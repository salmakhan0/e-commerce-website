import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <Container>
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Shop. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
