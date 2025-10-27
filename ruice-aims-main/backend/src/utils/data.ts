import { AcademicRecord } from "../models/academicRecord.model.js";

export const getDataFromId = async (
  uniId: string
): Promise<{
  session: string;
  batchNo: number;
  graduationYear: number;
  role: "admin" | "alumni" | "student" | "user";
}> => {
  const batchCode = uniId.slice(0, 2);
  const batchNo = parseInt(batchCode, 10); // 01 → 1, 09 → 9

  const startYear = 2000 + batchNo - 1;
  const endYear = 2000 + batchNo;

  const session = `${startYear}-${endYear}`;
  const graduationYear = 2000 + batchNo + 4;

  const academicRecord = await AcademicRecord.findOne({}, "lastAlumniBatch");
  const lastAlumniBatch = academicRecord?.lastAlumniBatch || 0;

  const role = batchNo > lastAlumniBatch ? "student" : "alumni";

  return {
    session,
    batchNo,
    graduationYear,
    role,
  };
};

export const users = [
  {
    fullName: "Abdullah Al Mamun",
    uniId: "0110177101",
    email: "s0110177101@example.com",
    password: "pass123",
  },
  {
    fullName: "Fatema Begum",
    uniId: "0211177102",
    email: "s0211177102@example.com",
    password: "pass123",
  },
  {
    fullName: "Rahim Uddin",
    uniId: "0312177103",
    email: "s0312177103@example.com",
    password: "pass123",
  },
  {
    fullName: "Sabina Yasmin",
    uniId: "0411377104",
    email: "s0411377104@example.com",
    password: "pass123",
  },
  {
    fullName: "Kamal Hossain",
    uniId: "0511477105",
    email: "s0511477105@example.com",
    password: "pass123",
  },
  {
    fullName: "Nusrat Jahan",
    uniId: "0611577106",
    email: "s0611577106@example.com",
    password: "pass123",
  },
  {
    fullName: "Shafiqul Islam",
    uniId: "0711677107",
    email: "s0711677107@example.com",
    password: "pass123",
  },
  {
    fullName: "Taslima Akter",
    uniId: "0811377108",
    email: "s0811377108@example.com",
    password: "pass123",
  },
  {
    fullName: "Arif Khan",
    uniId: "0911477109",
    email: "s0911477109@example.com",
    password: "pass123",
  },
  {
    fullName: "Sharmin Akter",
    uniId: "1011577110",
    email: "s1011577110@example.com",
    password: "pass123",
  },
  {
    fullName: "Jamal Uddin",
    uniId: "1111677111",
    email: "s1111677111@example.com",
    password: "pass123",
  },
  {
    fullName: "Nasrin Sultana",
    uniId: "1211377112",
    email: "s1211377112@example.com",
    password: "pass123",
  },
  {
    fullName: "Rafiqul Islam",
    uniId: "1311477113",
    email: "s1311477113@example.com",
    password: "pass123",
  },
  {
    fullName: "Mousumi Rahman",
    uniId: "1411577114",
    email: "s1411577114@example.com",
    password: "pass123",
  },
  {
    fullName: "Sazzad Hossain",
    uniId: "1511677115",
    email: "s1511677115@example.com",
    password: "pass123",
  },
  {
    fullName: "Farida Akter",
    uniId: "1611377116",
    email: "s1611377116@example.com",
    password: "pass123",
  },
  {
    fullName: "Imran Khan",
    uniId: "1711477117",
    email: "s1711477117@example.com",
    password: "pass123",
  },
  {
    fullName: "Shirin Sultana",
    uniId: "1811577118",
    email: "s1811577118@example.com",
    password: "pass123",
  },
  {
    fullName: "Mizanur Rahman",
    uniId: "1911677119",
    email: "s1911677119@example.com",
    password: "pass123",
  },
  {
    fullName: "Rashida Begum",
    uniId: "2011377120",
    email: "s2011377120@example.com",
    password: "pass123",
  },
  {
    fullName: "Shahidul Islam",
    uniId: "2111477121",
    email: "s2111477121@example.com",
    password: "pass123",
  },
  {
    fullName: "Nazma Akter",
    uniId: "2211577122",
    email: "s2211577122@example.com",
    password: "pass123",
  },
  {
    fullName: "Monir Hossain",
    uniId: "2311677123",
    email: "s2311677123@example.com",
    password: "pass123",
  },
  {
    fullName: "Rina Begum",
    uniId: "2411377124",
    email: "s2411377124@example.com",
    password: "pass123",
  },
  {
    fullName: "Salim Ahmed",
    uniId: "0110277125",
    email: "s0110277125@example.com",
    password: "pass123",
  },
  {
    fullName: "Farzana Akter",
    uniId: "0211377126",
    email: "s0211377126@example.com",
    password: "pass123",
  },
  {
    fullName: "Rubel Hossain",
    uniId: "0310477127",
    email: "s0310477127@example.com",
    password: "pass123",
  },
  {
    fullName: "Sumaiya Rahman",
    uniId: "0411577128",
    email: "s0411577128@example.com",
    password: "pass123",
  },
  {
    fullName: "Kamrul Islam",
    uniId: "0511677129",
    email: "s0511677129@example.com",
    password: "pass123",
  },
  {
    fullName: "Nupur Akter",
    uniId: "0610177130",
    email: "s0610177130@example.com",
    password: "pass123",
  },
  {
    fullName: "Shahin Mia",
    uniId: "0711277131",
    email: "s0711277131@example.com",
    password: "pass123",
  },
  {
    fullName: "Tania Islam",
    uniId: "0810377132",
    email: "s0810377132@example.com",
    password: "pass123",
  },
  {
    fullName: "Ashraful Alam",
    uniId: "0911477133",
    email: "s0911477133@example.com",
    password: "pass123",
  },
  {
    fullName: "Shapla Begum",
    uniId: "1010577134",
    email: "s1010577134@example.com",
    password: "pass123",
  },
  {
    fullName: "Jalal Uddin",
    uniId: "1110677135",
    email: "s1110677135@example.com",
    password: "pass123",
  },
  {
    fullName: "Nargis Akter",
    uniId: "1211577136",
    email: "s1211577136@example.com",
    password: "pass123",
  },
  {
    fullName: "Raihan Khan",
    uniId: "1310177137",
    email: "s1310177137@example.com",
    password: "pass123",
  },
  {
    fullName: "Morjina Begum",
    uniId: "1411277138",
    email: "s1411277138@example.com",
    password: "pass123",
  },
  {
    fullName: "Sohel Rana",
    uniId: "1510377139",
    email: "s1510377139@example.com",
    password: "pass123",
  },
  {
    fullName: "Fatima Khatun",
    uniId: "1611477140",
    email: "s1611477140@example.com",
    password: "pass123",
  },
  {
    fullName: "Ishtiaq Ahmed",
    uniId: "1710577141",
    email: "s1710577141@example.com",
    password: "pass123",
  },
  {
    fullName: "Sonia Akter",
    uniId: "1810677142",
    email: "s1810677142@example.com",
    password: "pass123",
  },
  {
    fullName: "Mizan Mia",
    uniId: "1911577143",
    email: "s1911577143@example.com",
    password: "pass123",
  },
  {
    fullName: "Roksana Begum",
    uniId: "2010177144",
    email: "s2010177144@example.com",
    password: "pass123",
  },
  {
    fullName: "Shamim Hossain",
    uniId: "2111277145",
    email: "s2111277145@example.com",
    password: "pass123",
  },
  {
    fullName: "Najma Khatun",
    uniId: "2210377146",
    email: "s2210377146@example.com",
    password: "pass123",
  },
  {
    fullName: "Mostafa Kamal",
    uniId: "2311477147",
    email: "s2311477147@example.com",
    password: "pass123",
  },
  {
    fullName: "Rekha Akter",
    uniId: "2410577148",
    email: "s2410577148@example.com",
    password: "pass123",
  },
  {
    fullName: "Anwar Hossain",
    uniId: "0110677149",
    email: "s0110677149@example.com",
    password: "pass123",
  },
  {
    fullName: "Forida Begum",
    uniId: "0211577150",
    email: "s0211577150@example.com",
    password: "pass123",
  },
  {
    fullName: "Rashed Ali",
    uniId: "0310177151",
    email: "s0310177151@example.com",
    password: "pass123",
  },
  {
    fullName: "Selina Akter",
    uniId: "0411277152",
    email: "s0411277152@example.com",
    password: "pass123",
  },
  {
    fullName: "Kabir Ahmed",
    uniId: "0510377153",
    email: "s0510377153@example.com",
    password: "pass123",
  },
  {
    fullName: "Nasima Khatun",
    uniId: "0611477154",
    email: "s0611477154@example.com",
    password: "pass123",
  },
  {
    fullName: "Siraj Uddin",
    uniId: "0710577155",
    email: "s0710577155@example.com",
    password: "pass123",
  },
  {
    fullName: "Tamanna Islam",
    uniId: "0810677156",
    email: "s0810677156@example.com",
    password: "pass123",
  },
  {
    fullName: "Azad Khan",
    uniId: "0911577157",
    email: "s0911577157@example.com",
    password: "pass123",
  },
  {
    fullName: "Sumi Akter",
    uniId: "1010177158",
    email: "s1010177158@example.com",
    password: "pass123",
  },
  {
    fullName: "Jahangir Alam",
    uniId: "1111277159",
    email: "s1111277159@example.com",
    password: "pass123",
  },
  {
    fullName: "Nilufar Yasmin",
    uniId: "1210377160",
    email: "s1210377160@example.com",
    password: "pass123",
  },
  {
    fullName: "Rafsan Ali",
    uniId: "1311477161",
    email: "s1311477161@example.com",
    password: "pass123",
  },
  {
    fullName: "Maliha Rahman",
    uniId: "1410577162",
    email: "s1410577162@example.com",
    password: "pass123",
  },
  {
    fullName: "Saiful Islam",
    uniId: "1510677163",
    email: "s1510677163@example.com",
    password: "pass123",
  },
  {
    fullName: "Farhana Begum",
    uniId: "1611577164",
    email: "s1611577164@example.com",
    password: "pass123",
  },
  {
    fullName: "Ibrahim Khalil",
    uniId: "1710177165",
    email: "s1710177165@example.com",
    password: "pass123",
  },
  {
    fullName: "Salma Khatun",
    uniId: "1811277166",
    email: "s1811277166@example.com",
    password: "pass123",
  },
  {
    fullName: "Mahbub Alam",
    uniId: "1910377167",
    email: "s1910377167@example.com",
    password: "pass123",
  },
  {
    fullName: "Rahima Begum",
    uniId: "2011477168",
    email: "s2011477168@example.com",
    password: "pass123",
  },
  {
    fullName: "Shohan Khan",
    uniId: "2110577169",
    email: "s2110577169@example.com",
    password: "pass123",
  },
  {
    fullName: "Nahida Akter",
    uniId: "2210677170",
    email: "s2210677170@example.com",
    password: "pass123",
  },
  {
    fullName: "Masud Parvez",
    uniId: "2311577171",
    email: "s2311577171@example.com",
    password: "pass123",
  },
  {
    fullName: "Romana Akter",
    uniId: "2410177172",
    email: "s2410177172@example.com",
    password: "pass123",
  },
  {
    fullName: "Aminul Islam",
    uniId: "0111277173",
    email: "s0111277173@example.com",
    password: "pass123",
  },
  {
    fullName: "Farjana Begum",
    uniId: "0210377174",
    email: "s0210377174@example.com",
    password: "pass123",
  },
  {
    fullName: "Riaz Uddin",
    uniId: "0311477175",
    email: "s0311477175@example.com",
    password: "pass123",
  },
  {
    fullName: "Sanjida Akter",
    uniId: "0410577176",
    email: "s0410577176@example.com",
    password: "pass123",
  },
  {
    fullName: "Kader Khan",
    uniId: "0510677177",
    email: "s0510677177@example.com",
    password: "pass123",
  },
  {
    fullName: "Nazia Sultana",
    uniId: "0611577178",
    email: "s0611577178@example.com",
    password: "pass123",
  },
  {
    fullName: "Shahadat Hossain",
    uniId: "0710177179",
    email: "s0710177179@example.com",
    password: "pass123",
  },
  {
    fullName: "Tania Khatun",
    uniId: "0811277180",
    email: "s0811277180@example.com",
    password: "pass123",
  },
  {
    fullName: "Arafat Rahman",
    uniId: "0910377181",
    email: "s0910377181@example.com",
    password: "pass123",
  },
  {
    fullName: "Shilpi Akter",
    uniId: "1011477182",
    email: "s1011477182@example.com",
    password: "pass123",
  },
  {
    fullName: "Jasim Uddin",
    uniId: "1110577183",
    email: "s1110577183@example.com",
    password: "pass123",
  },
  {
    fullName: "Nilufa Yasmin",
    uniId: "1210677184",
    email: "s1210677184@example.com",
    password: "pass123",
  },
  {
    fullName: "Rakibul Islam",
    uniId: "1311577185",
    email: "s1311577185@example.com",
    password: "pass123",
  },
  {
    fullName: "Munni Akter",
    uniId: "1410177186",
    email: "s1410177186@example.com",
    password: "pass123",
  },
  {
    fullName: "Sobuj Sheikh",
    uniId: "1511277187",
    email: "s1511277187@example.com",
    password: "pass123",
  },
  {
    fullName: "Firoza Begum",
    uniId: "1610377188",
    email: "s1610377188@example.com",
    password: "pass123",
  },
  {
    fullName: "Ismail Hossain",
    uniId: "1711477189",
    email: "s1711477189@example.com",
    password: "pass123",
  },
  {
    fullName: "Sadia Akter",
    uniId: "1810577190",
    email: "s1810577190@example.com",
    password: "pass123",
  },
  {
    fullName: "Milon Mia",
    uniId: "1910677191",
    email: "s1910677191@example.com",
    password: "pass123",
  },
  {
    fullName: "Rubina Khatun",
    uniId: "2011577192",
    email: "s2011577192@example.com",
    password: "pass123",
  },
  {
    fullName: "Shohag Khan",
    uniId: "2110177193",
    email: "s2110177193@example.com",
    password: "pass123",
  },
  {
    fullName: "Nasreen Akter",
    uniId: "2211277194",
    email: "s2211277194@example.com",
    password: "pass123",
  },
  {
    fullName: "Manik Mia",
    uniId: "2310377195",
    email: "s2310377195@example.com",
    password: "pass123",
  },
  {
    fullName: "Rima Begum",
    uniId: "2411477196",
    email: "s2411477196@example.com",
    password: "pass123",
  },
  {
    fullName: "Alamin Sheikh",
    uniId: "0110577197",
    email: "s0110577197@example.com",
    password: "pass123",
  },
  {
    fullName: "Ferdousi Begum",
    uniId: "0210677198",
    email: "s0210677198@example.com",
    password: "pass123",
  },
  {
    fullName: "Rezaul Karim",
    uniId: "0311577199",
    email: "s0311577199@example.com",
    password: "pass123",
  },
  {
    fullName: "Sadia Islam",
    uniId: "0410177200",
    email: "s0410177200@example.com",
    password: "pass123",
  },
];
