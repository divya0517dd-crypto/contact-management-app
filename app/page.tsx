"use client";

import { FormEvent, useEffect, useState } from "react";

type Contact = {
  id: number;
  name: string;
  email: string;
  phone: string;
  company: string;
};

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  // Load contacts from browser storage
  useEffect(() => {
    const savedContacts = localStorage.getItem("contacts");

    if (savedContacts) {
      try {
        setContacts(JSON.parse(savedContacts));
      } catch {
        setContacts([]);
      }
    }
  }, []);

  // Save contacts to browser storage
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setNameError("");
    setEmailError("");
    setPhoneError("");

    let hasError = false;

    if (!name.trim()) {
      setNameError("Full name is required");
      hasError = true;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      setEmailError("Email is required");
      hasError = true;
    } else if (!emailPattern.test(email)) {
      setEmailError("Enter a valid email address");
      hasError = true;
    }

    if (!phone.trim()) {
      setPhoneError("Phone number is required");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    const newContact: Contact = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
    };

    setContacts((oldContacts) => [
      ...oldContacts,
      newContact,
    ]);

    setName("");
    setEmail("");
    setPhone("");
    setCompany("");
  };

  const handleDelete = (id: number) => {
    const updatedContacts = contacts.filter(
      (contact) => contact.id !== id
    );

    setContacts(updatedContacts);
  };

  return (
    <main className="min-h-screen bg-gray-100 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Contact Management
          </h1>

          <p className="mt-2 text-gray-600">
            Add and manage your contacts
          </p>
        </div>

        {/* Contact Form */}
        <section className="rounded-xl bg-white p-6 shadow-md">
          <h2 className="mb-6 text-2xl font-semibold text-gray-800">
            Add Contact
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Full Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Full Name
              </label>

              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setNameError("");
                }}
                placeholder="Enter full name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />

              {nameError && (
                <p className="mt-1 text-sm text-red-500">
                  {nameError}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Email Address
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError("");
                }}
                placeholder="Enter email address"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />

              {emailError && (
                <p className="mt-1 text-sm text-red-500">
                  {emailError}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Phone Number
              </label>

              <input
                id="phone"
                type="text"
                inputMode="numeric"
                value={phone}
                onChange={(e) => {
                  const value = e.target.value;

                  if (/^\d*$/.test(value)) {
                    setPhone(value);
                    setPhoneError("");
                  }
                }}
                placeholder="Enter phone number"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />

              {phoneError && (
                <p className="mt-1 text-sm text-red-500">
                  {phoneError}
                </p>
              )}
            </div>

            {/* Company */}
            <div>
              <label
                htmlFor="company"
                className="mb-2 block text-sm font-medium text-gray-700"
              >
                Company Name
              </label>

              <input
                id="company"
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Enter company name"
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-blue-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Add Contact
            </button>
          </form>
        </section>

        {/* Contact Table */}
        <section className="mt-8 rounded-xl bg-white p-6 shadow-md">
          <h2 className="mb-6 text-2xl font-semibold text-gray-800">
            Contacts
          </h2>

          {contacts.length === 0 ? (
            <p className="text-gray-500">
              No contacts added yet.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b bg-gray-50">
                    <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                      Name
                    </th>

                    <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                      Email
                    </th>

                    <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                      Phone
                    </th>

                    <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                      Company
                    </th>

                    <th className="px-4 py-3 text-sm font-semibold text-gray-700">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {contacts.map((contact) => (
                    <tr
                      key={contact.id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="px-4 py-4 text-gray-800">
                        {contact.name}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {contact.email}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {contact.phone}
                      </td>

                      <td className="px-4 py-4 text-gray-700">
                        {contact.company || "-"}
                      </td>

                      <td className="px-4 py-4">
                        <button
                          type="button"
                          onClick={() =>
                            handleDelete(contact.id)
                          }
                          className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

      </div>
    </main>
  );
}