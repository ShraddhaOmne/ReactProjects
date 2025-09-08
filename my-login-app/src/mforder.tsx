import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, Search } from "lucide-react";

// Sample data (replace with API response if needed)
const sipData = [
  {
    status: "Active",
    ucc: "ONT0001",
    scheme: "HDFC TOP 100 FUND - DIRECT",
    regDate: "23-Jul-25 13:20:00",
    startDate: "23-Jul-25",
    endDate: "23-Jul-25",
    amount: "₹ 500000.00",
    frequency: "Monthly",
  },
  {
    status: "Active",
    ucc: "ONT0002",
    scheme: "ICICI Prudential Mutual Fund",
    regDate: "24-Jul-25 09:15:00",
    startDate: "24-Jul-25",
    endDate: "24-Jul-25",
    amount: "₹ 510000.00",
    frequency: "Monthly",
  },
  // Add more rows as required...
];

export default function SipBookPage() {
  const [search, setSearch] = useState("");

  const filteredData = sipData.filter(
    (item) =>
      item.scheme.toLowerCase().includes(search.toLowerCase()) ||
      item.ucc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 mb-4">
        Reports {">"} <span className="text-blue-600">SIP book</span>
      </div>

      {/* Header */}
      <h1 className="text-2xl font-semibold mb-2">SIP book</h1>
      <p className="text-gray-600 mb-6">
        Upload and track SIP registration files for mutual fund schemes
      </p>

      {/* Search + Export */}
      <div className="flex justify-between items-center mb-4">
        <div className="relative w-1/3">
          <Search className="absolute left-2 top-2.5 text-gray-400" size={18} />
          <Input
            placeholder="Search Scheme name, UCC code"
            className="pl-8"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button>Export</Button>
      </div>

      {/* Table */}
      <Card>
        <CardContent>
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="p-3">Status</th>
                <th className="p-3">UCC code</th>
                <th className="p-3">Scheme name</th>
                <th className="p-3">Regn date and time</th>
                <th className="p-3">Start date</th>
                <th className="p-3">End date</th>
                <th className="p-3">Instalment amount</th>
                <th className="p-3">Frequency type</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-3">
                    <span className="px-2 py-1 text-xs rounded bg-green-100 text-green-700">
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3 font-medium">{item.ucc}</td>
                  <td className="p-3">{item.scheme}</td>
                  <td className="p-3">{item.regDate}</td>
                  <td className="p-3">{item.startDate}</td>
                  <td className="p-3">{item.endDate}</td>
                  <td className="p-3">{item.amount}</td>
                  <td className="p-3 flex items-center">
                    {item.frequency}
                    <ChevronDown className="ml-1 w-4 h-4 text-gray-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 text-sm text-gray-600">
        <span>Page 17 of 1115</span>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="bg-blue-600 text-white"
          >
            1
          </Button>
          <Button variant="outline" size="sm">
            2
          </Button>
          <Button variant="outline" size="sm">
            3
          </Button>
          <Button variant="outline" size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
