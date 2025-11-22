import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Link,
  Preview,
  Section,
  Tailwind,
  Text,
} from "@react-email/components";

interface PasswordResetEmailProps {
  userEmail: string;
  resetURL: string;
}

export const PasswordResetEmail = ({
  userEmail,
  resetURL,
}: PasswordResetEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Reset your password</Preview>
      <Tailwind>
        <Body className="bg-gray-50 font-sans">
          <Container className="mx-auto my-10 max-w-2xl rounded-lg bg-white p-8 shadow-lg">
            <Heading className="mb-6 text-center text-3xl font-bold text-gray-900">
              Reset your password
            </Heading>

            <Text className="mb-4 text-base text-gray-700">Hello,</Text>

            <Text className="mb-4 text-base text-gray-700">
              You requested to reset your password for{" "}
              <span className="font-semibold">{userEmail}</span>. Click the
              button below to proceed:
            </Text>

            <Section className="my-8 text-center">
              <Button
                className="inline-block rounded-md bg-indigo-600 px-8 py-3 text-base font-semibold text-white no-underline hover:bg-indigo-700"
                href={resetURL}
              >
                Reset Password
              </Button>
            </Section>

            <Text className="mb-4 text-sm text-gray-600">
              If you didn't request this, you can safely ignore this email.
            </Text>

            <Text className="mb-4 text-sm text-gray-600">
              This link will expire in 1 hour for security reasons.
            </Text>

            <Section className="mt-8 border-t border-gray-200 pt-6">
              <Text className="text-xs text-gray-500">
                If the button doesn't work, copy and paste this URL into your
                browser:
              </Text>
              <Link
                href={resetURL}
                className="text-xs break-all text-indigo-600 underline"
              >
                {resetURL}
              </Link>
            </Section>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  );
};

export default PasswordResetEmail;
