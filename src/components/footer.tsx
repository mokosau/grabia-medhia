// src/components/footer.tsx
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-12 py-8">
      <div className="container mx-auto px-4 text-center text-gray-500">
        <div className="flex justify-center space-x-6 mb-4">
          <Link href="/terms" className="hover:text-gray-800 transition-colors">利用規約</Link>
          <Link href="/privacy" className="hover:text-gray-800 transition-colors">プライバシーポリシー</Link>
        </div>
        <p>&copy; {new Date().getFullYear()} Gravure Collection. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
