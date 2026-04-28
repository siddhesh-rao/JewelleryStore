import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCurrency } from "../../utils/formatters.js";

const tooltipStyle = {
  background: "rgba(255, 252, 247, 0.98)",
  border: "1px solid rgba(208, 149, 96, 0.25)",
  borderRadius: "18px",
  color: "#4b281b",
};

const AnalyticsCharts = ({ monthlyData, yearlyData }) => (
  <div className="grid gap-6 xl:grid-cols-2">
    <div className="luxury-panel rounded-[30px] p-5">
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">Monthly Revenue</p>
        <h3 className="mt-2 text-3xl font-semibold text-[#4b281b]">Sales flow by month</h3>
      </div>
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData}>
            <CartesianGrid stroke="rgba(125,92,68,0.12)" vertical={false} />
            <XAxis dataKey="label" stroke="#8f7768" />
            <YAxis stroke="#8f7768" tickFormatter={(value) => `Rs ${value / 1000}k`} />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value, name) =>
                name === "revenue" ? formatCurrency(value) : `${value} units`
              }
            />
            <Bar dataKey="revenue" fill="#b86449" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="luxury-panel rounded-[30px] p-5">
      <div className="mb-5">
        <p className="text-xs uppercase tracking-[0.3em] text-[#a45a42]">Yearly Trend</p>
        <h3 className="mt-2 text-3xl font-semibold text-[#4b281b]">Revenue progression</h3>
      </div>
      <div className="h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={yearlyData}>
            <CartesianGrid stroke="rgba(125,92,68,0.12)" vertical={false} />
            <XAxis dataKey="label" stroke="#8f7768" />
            <YAxis stroke="#8f7768" tickFormatter={(value) => `Rs ${value / 1000}k`} />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={(value, name) =>
                name === "revenue" ? formatCurrency(value) : `${value} units`
              }
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#8f4b34"
              strokeWidth={3}
              dot={{ fill: "#8f4b34", strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: "#d9a788" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default AnalyticsCharts;
