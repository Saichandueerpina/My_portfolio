
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

const contactSchema = z.object({
    name: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(254),
    subject: z.string().trim().min(3).max(150),
    message: z.string().trim().min(10).max(5000),
});

export const Route = createFileRoute("/api/contact")({
    server: {
        handlers: {
            POST: async ({ request }) => {
                try {
                    const apiKey = process.env["EMAILVYN_API_KEY"];

                    if (!apiKey) {
                        return Response.json(
                            { error: "Email service is not configured." },
                            { status: 500 }
                        );
                    }

                    const body = await request.json();
                    const result = contactSchema.safeParse(body);

                    if (!result.success) {
                        return Response.json(
                            { error: "Please check your form details." },
                            { status: 400 }
                        );
                    }

                    const { name, email, subject, message } = result.data;

                    const emailResponse = await fetch(
                        "https://api.emailvyn.com/v1/messages",
                        {
                            method: "POST",
                            headers: {
                                Authorization: `Bearer ${apiKey}`,
                                "Content-Type": "application/json",
                            },
                            body: JSON.stringify({
                                from: "portfolio@mail.saichandueerpina.com",
                                to: "contact@saichandueerpina.com",
                                subject: `Portfolio Contact: ${subject}`,
                                text: [
                                    `Name: ${name}`,
                                    `Visitor Email: ${email}`,
                                    "",
                                    "Message:",
                                    message,
                                ].join("\n"),
                            }),
                        }
                    );


                    if (!emailResponse.ok) {
                        const errorDetails = await emailResponse.text();

                        console.error(
                            "EmailVyn request failed:",
                            emailResponse.status,
                            errorDetails
                        );

                        return Response.json(
                            { error: "Unable to send your message." },
                            { status: 502 }
                        );
                    }


                    return Response.json({ success: true });
                } catch (error) {
                    console.error("Contact API error:", error);

                    return Response.json(
                        { error: "Something went wrong." },
                        { status: 500 }
                    );
                }
            },
        },
    },
});
