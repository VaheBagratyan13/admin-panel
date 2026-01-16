import Link from "next/link"
import { navImages } from "@/components/navImg/imges"
import Image from "next/image"
export default function Navbar() {
    let navItems = [
        {
            id: 1,
            name: "Dashboard",
            href: "/",
            image: navImages[0].src,
        },
        {
            id: 2,
            name: "Stock In",
            href: "/about",
            image: navImages[1].src,
        },
        {
            id: 3,
            name: "Stock Out",
            href: "/contact",
            image: navImages[2].src,
        },
        {
            id: 4,
            name: "Order Request",
            href: "/order-request",
            image: navImages[3].src,
        },
        {
            id: 5,
            name: "Accounting",
            href: "/accounting",
            image: navImages[4].src,
        },
        {
            id: 6,
            name: "Food Menu",
            href: "/food-menu",
            image: navImages[5].src,
        },
        {
            id: 7,
            name: "Transaction",
            href: "/transaction",
            image: navImages[6].src,
        },
        {
            id: 8,
            name: "User",
            href: "/user",
            image: navImages[7].src,
        },
        {
            id: 9,
            name: "Feedback",
            href: "/feedback",
            image: navImages[8].src,
        },
    ]
  return (
    <div className="flex flex-col  items-center justify-center border-3 gap-4 p-4 border-brand shadow-md shadow-black/50 rounded-xl ">
      {navItems.map((item) => (

        <Link href={item.href} key={item.id} className="flex flex-col items-center hover:cursor-pointer hover:bg-brand/10 rounded-md " >
            <Image src={item.image} alt={item.name} width={50} height={50}  />
            <span className="text-[10px] font-bold">{item.name}</span>
          </Link>
        ))}
      </div>
  )
}
