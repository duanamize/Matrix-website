import type { Client } from "./schemas";

// Organisations named in the founder's profile and shown on the previous website.
// These are organisations the founder delivered for in previous roles, not Matrix clients.
// Set "approved" to false to remove one from the site.
export const clients: Client[] = [
  { name: "Yotta", approved: true, context: "Previous employer" },
  {
    name: "Hewlett Packard Enterprise",
    approved: true,
    logo: { src: "/clients/hpe.svg", width: 530, height: 221 },
    context: "Previous employer",
  },
  {
    name: "Adani",
    approved: true,
    logo: { src: "/clients/adani.svg", width: 319, height: 112 },
    context: "Captive data center, Gandhinagar",
  },
  {
    name: "National Informatics Centre",
    approved: true,
    logo: { src: "/clients/nic.svg", width: 1172, height: 321 },
    context: "National data centers, Delhi and Guwahati",
  },
  { name: "RailTel", approved: true, context: "Tier III data center" },
  {
    name: "Vodafone",
    approved: true,
    logo: { src: "/clients/vodafone.svg", width: 141, height: 35 },
    context: "Captive data center, Navi Mumbai",
  },
  {
    name: "State Bank of India",
    approved: true,
    logo: { src: "/clients/sbi.svg", width: 100, height: 34 },
    context: "Solution engineering, Hyderabad",
  },
  { name: "Bank of Baroda", approved: true, context: "BOT data center, Hyderabad" },
  {
    name: "ICICI Bank",
    approved: true,
    logo: { src: "/clients/icici-bank.svg", width: 803, height: 161 },
    context: "Colocation data center",
  },
  {
    name: "Wells Fargo",
    approved: true,
    logo: { src: "/clients/wells-fargo.svg", width: 100, height: 100 },
    context: "Colocation data center",
  },
  {
    name: "BSE",
    approved: true,
    logo: { src: "/clients/bse.svg", width: 79, height: 49 },
    context: "Tier III data center, Mumbai",
  },
  { name: "NCDEX", approved: true, context: "Colocation" },
  {
    name: "Maruti Suzuki",
    approved: true,
    logo: { src: "/clients/maruti-suzuki.svg", width: 450, height: 50 },
    context: "HPC upgrade, Gurugram",
  },
  { name: "Thane Smart City", approved: true, context: "Integrated city data center" },
];
