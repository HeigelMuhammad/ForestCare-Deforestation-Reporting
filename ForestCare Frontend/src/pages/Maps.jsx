import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useState, useEffect } from "react";
import { parseStringPromise } from "xml2js";

function Maps() {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    // Memuat file XML
    fetch("components/Peta/metadata.xml")
      .then((response) => response.text())
      .then((xmlText) =>
        parseStringPromise(xmlText).then((result) => {
          // Ekstrak koordinat geografis dari XML
          const extent =
            result["MD_Metadata"]["identificationInfo"][0][
              "MD_DataIdentification"
            ][0]["extent"][1]["EX_Extent"][0]["geographicElement"][0][
              "EX_GeographicBoundingBox"
            ][0];

          const coordinates = [
            {
              lat: parseFloat(extent["northBoundLatitude"][0]),
              lng: parseFloat(extent["westBoundLongitude"][0]),
            },
            {
              lat: parseFloat(extent["southBoundLatitude"][0]),
              lng: parseFloat(extent["eastBoundLongitude"][0]),
            },
          ];

          setLocations(coordinates);
        })
      )
      .catch((error) => console.error("Error loading XML:", error));
  }, []);

  return (
    <div>
      <div className="z-40 sticky">
        <Navbar />
      </div>
      <div className="mt-12 -z-40" style={{ height: "100vh" }}>
        <h1 className="text-center text-2xl font-bold mb-4">
          Peta dengan React Leaflet
        </h1>

        {/* Peta menggunakan MapContainer dari React Leaflet */}
        <MapContainer
          center={[0, 120]} // Koordinat pusat default (Indonesia)
          zoom={5}
          style={{ height: "700px", width: "100%" }}
        >
          {/* Lapisan peta menggunakan OpenStreetMap */}
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />

          {/* Tampilkan marker untuk setiap lokasi */}
          {locations.map((location, index) => (
            <Marker key={index} position={[location.lat, location.lng]}>
              <Popup>
                Titik koordinat: {location.lat}, {location.lng}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
}

export default Maps;
