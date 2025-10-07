import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '../../../lib/prisma';

export async function POST(request) {
  const { email, password, name, gender } = await request.json();

  if (!email || !password || !name || !gender) {
    return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
  }

  try {
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        gender,
        avatar: gender === 'male' ? '/boy.svg' : '/girl.svg',
      },
    });

    const { password: _, ...userWithoutPassword } = user;
    return NextResponse.json({ user: userWithoutPassword });

      const data = await res.json();
      if (res.ok) {
        setSuccess("Compte créé avec succès !");
        setFormData({ name: "", email: "", password: "", gender: "" });
      } else {
        setError(data.error || "Erreur lors de l'inscription");
      }
    } catch {
      setError("Erreur de connexion au serveur");
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="card w-96 bg-base-100 shadow-xl">
        <div className="card-body">
          <h2 className="card-title justify-center text-primary text-2xl mb-4">
            Register
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label className="label">
                <span className="label-text">Nom</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Entrez votre nom"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Entrez votre email"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Mot de passe</span>
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="********"
                required
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text">Genre</span>
              </label>
              <div className="flex gap-4 mt-1">
                <label className="label cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={formData.gender === "male"}
                    onChange={handleChange}
                    className="radio radio-primary"
                  />
                  <span className="label-text ml-2">Homme</span>
                </label>

                <label className="label cursor-pointer">
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={formData.gender === "female"}
                    onChange={handleChange}
                    className="radio radio-secondary"
                  />
                  <span className="label-text ml-2">Femme</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary mt-4"
              disabled={loading}
            >
              {loading ? "Inscription..." : "Register"}
            </button>

            {error && <p className="text-error text-sm mt-2">{error}</p>}
            {success && <p className="text-success text-sm mt-2">{success}</p>}
          </form>
        </div>
      </div>
  );

