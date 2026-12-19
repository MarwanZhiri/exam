import { Navigate } from "react-router";
import { Alert, Button, Stack, TextField } from "@mui/material";
import { useState, type ChangeEvent, type SubmitEvent } from "react";
import type { User } from "../models/user";
import * as AuthService from "../services/auth.service";

interface PasswordsPageProps {
  token: string | null;
  isLoggedIn: boolean;
  user: User | null;
}

interface EditPasswordForm {
  currentPassword: string;
  newPassword: string;
  confirmedPassword: string;
}

const PasswordsPage = ({ token, isLoggedIn, user }: PasswordsPageProps) => {
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [form, setForm] = useState<EditPasswordForm>({ currentPassword: "", newPassword: "", confirmedPassword: "" });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setError(null);
    setSuccess(false);

    if (form.newPassword !== form.confirmedPassword) return;
    if(form.currentPassword === form.newPassword){
        setError("Nouveau mot de passe et mot de passe actuel identique")
    }

    try {
      await AuthService.editPassword(token ?? "", form.currentPassword, form.newPassword);
      setSuccess(true);
      setSubmitted(false);
      setForm({ currentPassword: "", newPassword: "", confirmedPassword: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    }
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  if (!isLoggedIn || !user) return <Navigate to="/login" />;

  return (
    <Stack component="form" spacing={2} onSubmit={handleSubmit}>
      <TextField label="Current Password" name="currentPassword" type="password" value={form.currentPassword} onChange={handleChange} required />
      <TextField label="New Password" name="newPassword" type="password" value={form.newPassword} onChange={handleChange} required />
      <TextField
        label="Confirm Password"
        name="confirmedPassword"
        type="password"
        value={form.confirmedPassword}
        onChange={handleChange}
        required
        error={submitted && form.confirmedPassword !== form.newPassword}
        helperText={submitted && form.confirmedPassword !== form.newPassword ? "Les deux mots de passe doivent être identiques" : ""}
      />
      {error && <Alert severity="error">{error}</Alert>}
      {success && <Alert severity="success">Mot de passe modifié</Alert>}
      <Button type="submit" variant="contained">Enregistrer</Button>
    </Stack>
  );
};

export default PasswordsPage;