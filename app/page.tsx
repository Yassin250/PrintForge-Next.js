import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main>
      <section className="flex flex-col md:flex-row items-center justify-between gap-8 px-6 py-12 mx-auto max-w-7xl">
        {/* Text Content */}
        <div className="flex-1 space-y-6 text-center md:text-left">
          <p className="hidden md:block text-sm text-gray-600 uppercase">
            Your go-to platform for 3D printing files
          </p>

          <h1 className="text-4xl md:text-5xl font-bold">
            Discover what's possible with 3D Printing
          </h1>

          <p className="text-lg text-gray-600">
            Join our community of creators and explore a vast library of user-submitted models.
          </p>

          <div className="flex justify-center md:justify-start gap-4">
            <Link href="/3d-models">
              <button className="px-6 py-3 text-black transition duration-100 bg-white border-2 border-black hover:bg-black hover:text-white">
                Browse Models
              </button>
            </Link>
          </div>
        </div>

        {/* Hero Image */}
        <div className="flex-1">
          <Image
            src="/hero-image.png"
            width={400}
            height={400}
            alt="3D Printing Hero"
            className="mx-auto md:mx-0 rounded-lg"
          />
        </div>
      </section>
    </main>
  );
}
