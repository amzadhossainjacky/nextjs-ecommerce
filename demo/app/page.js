import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main>
        <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-200">
          Welcome to Next.js 16 Ecommerce Starter!
        </h1>
        <p className="mt-4 text-gray-600 dark:text-gray-400">
          This is a simple starter template for ecommerce websites built with Next.js 16. You can customize it to fit your needs and start building your online store today!
        </p>
      </main>
    </div>
  );
}
