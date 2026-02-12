import { Caption } from '@/components/ui/typography';

export default function TierTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-offwhite">
            <th className="border border-border p-4 text-left">
              <Caption className="font-bold">Benefit</Caption>
            </th>
            <th className="border border-border p-4 text-center">
              <Caption className="font-bold">Free Member</Caption>
            </th>
            <th className="border border-border p-4 text-center bg-gold">
              <Caption className="font-bold">Paying Supporter</Caption>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-border p-4">
              <Caption>Email updates</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-green-600 text-xl">✓</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
          <tr>
            <td className="border border-border p-4">
              <Caption>Third Door Map access</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-green-600 text-xl">✓</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
          <tr>
            <td className="border border-border p-4">
              <Caption>Public episodes</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-green-600 text-xl">✓</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
          <tr>
            <td className="border border-border p-4">
              <Caption>Early access to episodes</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-red-600 text-xl">✗</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
          <tr>
            <td className="border border-border p-4">
              <Caption>Extended interviews</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-red-600 text-xl">✗</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
          <tr>
            <td className="border border-border p-4">
              <Caption>BTS notes & director commentary</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-red-600 text-xl">✗</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
          <tr>
            <td className="border border-border p-4">
              <Caption>Input on next stories</Caption>
            </td>
            <td className="border border-border p-4 text-center">
              <span className="text-red-600 text-xl">✗</span>
            </td>
            <td className="border border-border p-4 text-center bg-gold/10">
              <span className="text-green-600 text-xl">✓</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
