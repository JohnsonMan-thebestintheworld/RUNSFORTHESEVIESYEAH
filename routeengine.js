const runs = [
  { title: "Parker Loop", desc: ".3 miles — Score 3/10", link: "https://onthegomap.com/s/svt83utj", image: "routepics/route1.jpg" },
  { title: "Triangle", desc: "1 mile — Score 5/10", link: "https://onthegomap.com/s/cj02srjq", image: "routepics/route2.jpg" },
  { title: "Parade", desc: "1.57 miles — Score 5/10", link: "https://onthegomap.com/s/kgvsh0ko", image: "routepics/route3.jpg" },
  { title: "Cohen", desc: "2.12 miles — Score 8/10", link: "https://onthegomap.com/s/5reuoe2f", image: "routepics/placeholder.jpg" },
  { title: "Thornbush", desc: "2.2 miles — Score 6.5/10", link: "https://onthegomap.com/s/dst7jept", image: "routepics/placeholder.jpg" },
  { title: "Abandoned House V1", desc: "2.7 miles — Score 5/10", link: "https://onthegomap.com/s/p1bco96i", image: "routepics/placeholder.jpg" },
  { title: "Gillette", desc: "2.9 miles — Score 4/10", link: "https://onthegomap.com/s/3bi1cgik", image: "routepics/placeholder.jpg" },
  { title: "Redtail", desc: "3.1 miles — Score 7/10", link: "https://onthegomap.com/s/63tn2nt7", image: "routepics/placeholder.jpg" },
  { title: "Abandoned House V2", desc: "3.3 miles — Score 6/10", link: "https://onthegomap.com/s/dst1uaut", image: "routepics/placeholder.jpg" },
  { title: "Mirror Lake Variation", desc: "3.9 miles — Score 5/10", link: "https://onthegomap.com/s/me9nj2he", image: "routepics/placeholder.jpg" },
  { title: "Big Game", desc: "4 miles — Score 6/10", link: "https://onthegomap.com/s/kgueuk2h", image: "routepics/placeholder.jpg" },
  { title: "Big Red", desc: "4.4 miles", link: "https://onthegomap.com/s/6ldo5vu5", image: "routepics/placeholder.jpg" },
  { title: "BEMIS", desc: "4.4 miles — Score 3/10", link: "https://onthegomap.com/s/bepce8pr", image: "routepics/placeholder.jpg" },
  { title: "Safari", desc: "5.1 miles — Score 7/10", link: "https://onthegomap.com/s/rb77csq0", image: "routepics/placeholder.jpg" },
  { title: "CorMamma", desc: "5.5 miles — Score 5/10", link: "https://onthegomap.com/s/5u7h9dma", image: "routepics/placeholder.jpg" },
  { title: "Ayer Rotary", desc: "5.5 miles — Score 6/10", link: "https://onthegomap.com/s/6v2ajmr3", image: "routepics/placeholder.jpg" },
  { title: "Knifes Edge", desc: "6 miles — Score 8/10", link: "https://onthegomap.com/s/5s1mp1m9", image: "routepics/placeholder.jpg" },
  { title: "SHORT MAMA", desc: "6.11 miles — Score 5/10", link: "https://onthegomap.com/s/bk9vn31r", image: "routepics/placeholder.jpg" },
  { title: "Rail Trail", desc: "6.2 miles — Score 6/10", link: "https://onthegomap.com/s/njcmklf0", image: "routepics/placeholder.jpg" },
  { title: "Lockdown Bum", desc: "6.66 miles — Score 7/10", link: "https://onthegomap.com/s/vhjlkavk", image: "routepics/placeholder.jpg" },
  { title: "Harvard Yard", desc: "7 miles — Score 9/10", link: "https://onthegomap.com/s/c6r9q840", image: "routepics/placeholder.jpg" },
  { title: "Lockdown OG", desc: "7.58 miles — Score 8/10", link: "https://onthegomap.com/s/19hv30qh", image: "routepics/placeholder.jpg" },
  { title: "Shocker Wocker", desc: "7.8 miles — Score 8/10", link: "https://onthegomap.com/s/7k1pttqf", image: "routepics/placeholder.jpg" },
  { title: "ScherMAMA", desc: "8.4 miles — Score 9/10", link: "#", image: "routepics/placeholder.jpg" },
  { title: "Chill Niche Run", desc: "8.6 miles — Score 9/10", link: "https://onthegomap.com/s/encputdp", image: "routepics/placeholder.jpg" },
  { title: "Dagobah", desc: "10 miles — Score 10/10", link: "https://onthegomap.com/s/mt79u790", image: "routepics/dagobah.jpg" },
  { title: "Random Harvard Long Run", desc: "10 miles — Score 8/10", link: "https://onthegomap.com/s/0p2q3923", image: "routepics/placeholder.jpg" },
  { title: "Shirley Hose", desc: "12 miles — Score 9/10", link: "https://onthegomap.com/s/mm9269e6", image: "routepics/placeholder.jpg" }
];

let index = 0;

function updateRun() {
  document.getElementById("runImage").src = runs[index].image;
  document.getElementById("runTitle").innerText = runs[index].title;
  document.getElementById("runDescription").innerText = runs[index].desc;
  document.getElementById("runLink").href = runs[index].link;
}

function nextRun() {
  index = (index + 1) % runs.length;
  updateRun();
}

function prevRun() {
  index = (index - 1 + runs.length) % runs.length;
  updateRun();
}

updateRun();