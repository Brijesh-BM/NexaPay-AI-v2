import { useEffect, useRef } from "react";

export default function Scan() {

  const videoRef = useRef(null);

  useEffect(() => {

    navigator.mediaDevices
      .getUserMedia({
        video: true,
      })
      .then((stream) => {

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

      })
      .catch((err) => {
        console.log(err);
        alert("Camera Permission Denied");
      });

  }, []);

  return (

    <div className="min-h-screen bg-black text-white p-6">

      <h1 className="text-4xl font-bold">
        Scan & Pay
      </h1>

      <div className="mt-10 border-4 border-blue-500 rounded-3xl overflow-hidden">

        <video
          ref={videoRef}
          autoPlay
          playsInline
          className="w-full h-[500px] object-cover"
        />

      </div>

    </div>
  );
}