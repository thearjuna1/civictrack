import Image from "next/image";
import Link from "next/link";

type CardProps = {
  title: string;
  description: string;
  image: string;
  action?: { label: string; href: string };
};

export default function Card({ title, description, image, action }: CardProps) {
  return (
    <div className="rounded-xl border border-gray-200 p-6 shadow-sm">
      <Image src={image} alt="" width={48} height={48} />
      <h3 className="mt-4 text-xl font-semibold">{title}</h3>
      <p className="mt-2 text-gray-600">{description}</p>
      {action && (
        <Link href={action.href} className="inline-block mt-4 text-blue-700 hover:underline">
          {action.label}
        </Link>
      )}
    </div>
  );
}