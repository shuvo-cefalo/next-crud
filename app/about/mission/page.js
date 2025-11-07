import SampleButton from "@/app/components/SampleButon";
import Image from "next/image";
import anyImageName from "@/public/images/Nature_MrityunjoyDas_Veyt.jpg";
export default function Mission() {
  return (
    <main>
      <div>
        <p>Mission Page</p>
      </div>
      <div className="w-[400px]">
        <Image placeholder="blur" src={anyImageName} alt="anyImageName" />
      </div>
      <SampleButton />
    </main>
  );
}
