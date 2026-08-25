//นำเข้าcssตามด้วยjs
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle.min.js"
import "leaflet/dist/leaflet.css"
import L from "leaflet"
import "./style.css"

var map = new L.Map("map", {
    //L.map คือ class ใส้ parameter 2  ตัวคือ center กับ zom เก็บใน parameter เชื่อmap
    center: [18.788646864331245, 98.98195738586321],
    zoom: 13
    //เขียนแบบarray

})
var osm = new L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: 'xx'
});

var Esri_WorldImagery = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'xx'
});

var Esri_OceanBasemap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Ocean/World_Ocean_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'xx'
});

var CartoDB_DarkMatter = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
});

var maker1 = new L.marker([18.798059986921707, 98.95191145525264]).bindPopup("หอชาย6")
var maker2 = new L.marker([18.78764262258477, 98.95323827745248]).bindPopup("กิตติกานต์พลัส")
var roadGeom = [
    [18.802611219033594, 98.95151036017462],
    [18.80337566722446, 98.94953024909499],
    [18.803972450928466, 98.94905203005383],
    [18.803876370389908, 98.94880285248377],
    [18.802612798726233, 98.94833714779561],
    [18.802816791894234, 98.9479216382301],
    [18.803413054851482, 98.94760679610805],
    [18.803668537086985, 98.9474325770725],
    [18.80424197039686, 98.94681042598168],
    [18.804437974007463, 98.94690278887032],
    [18.80412460393365, 98.94755363883732],
    [18.80421786511229, 98.94810018162967],
]
//สร้างตัวแปรมาเก็บเเทนarrayเดิมเเละทำarrayซ้อนArray
var line = new L.polyline(roadGeom, { color: "#215E61" }).bindPopup("เส้นทางวิ่งวันนี้")
//เรียกตัวแปร(roadGeom)มาใส่เลย
var angGeom = [
    [18.806345729464727, 98.95128935838274],
    [18.805409506945225, 98.95048451469106],
    [18.805149639539955, 98.94981271671709],
    [18.80553429631695, 98.94832279183694],
    [18.806430082354716, 98.94784511672223],
    [18.806553577769094, 98.94871721600592],
    [18.80742170870325, 98.94893191202297],
    [18.80841450533062, 98.9493333979191],
    [18.809501618108637, 98.94871965273475],
    [18.80981748385378, 98.94889511772533],
    [18.808444223458093, 98.95015342915522],
    [18.80739575691222, 98.95133697678088],
    [18.806345729464727, 98.95128935838274],
]

var angkeaw = new L.polygon(angGeom, { color: "#BE1A1A", fillColor: "#F8EBAB" }).bindPopup("อ่างแก้ว")

var amphoe = new L.tileLayer.wms("https://engrids.soc.cmu.ac.th/geoserver/cm_dwr/wms?", {
    layers: "cm_dwr:cm_dwr_amphoe_4326",
    format: "image/png",
    transparent: "true",
    //layar:workspace:layername
})
var village = new L.tileLayer.wms("https://engrids.soc.cmu.ac.th/geoserver/cm_dwr/wms?", {
    layers: "cm_dwr:cm_dwr_village_4326",
    format: "image/png",
    transparent: "true",
})
var trans = new L.tileLayer.wms("https://engrids.soc.cmu.ac.th/geoserver/cm_dwr/wms?", {
    layers: "cm_dwr:cm_dwr_trans_4326",
    format: "image/png",
    transparent: "true",
})
var lu = new L.tileLayer.wms("https://engrids.soc.cmu.ac.th/geoserver/cm_dwr/wms?", {
    layers: "cm_dwr:cm_dwr_landuse_4326",
    format: "image/png",
    transparent: "true",
    opacity: 0.5

})
var baseMap = {
    "Esri WorldImagery": Esri_WorldImagery.addTo(map),
    "Open Street Map": osm,
    "Esri Ocean Basemap": Esri_OceanBasemap,
    "Dark Map": CartoDB_DarkMatter,
}

var overlay = {
    "การใช้ประโยชน์ที่ดิน": lu,
    "หอเนส": maker1.addTo(map),
    "หอโฟลค์": maker2.addTo(map),
    "ถนนวันนี้": line,
    "อ่างแก้ว": angkeaw,
    "ขอบเขตอำเภอห์": amphoe,
    "หมู่บ้าน": village,
    "ถนน": trans,

    //ซ้ายคือชื่อเรียกว่าคือตัวเเปรที่ตั้งไว้ด้านบนแต่จะยังไม่ได้setเลยต้องติ๊กก่อนถึงจะขึ้น

}

L.control.layers(baseMap, overlay).addTo(map)


map.on("click", (eheremoopee) => {
    console.log(eheremoopee.latlng)
    document.getElementById("lat").innerHTML = eheremoopee.latlng.lat
    document.getElementById("lng").innerHTML = eheremoopee.latlng.lng
    //documentlinkhtmlกับappjs
})




//
