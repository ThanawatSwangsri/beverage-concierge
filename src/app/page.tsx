import PreferenceForm from "@/components/PreferenceForm";

export default function Home() {
  return (
    <main className="p-6 md:p-10">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-orange-500 mb-3">
          Beverage Concierge AI
        </h1>
        <p className="text-gray-600 text-lg md:text-xl">
          AI ผู้ช่วยแนะนำเครื่องดื่มที่เหมาะกับคุณ
        </p>
      </div>

      <PreferenceForm />
    </main>
  );
}
