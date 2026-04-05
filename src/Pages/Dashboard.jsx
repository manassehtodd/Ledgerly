import { useApp } from "../context/AppContext";
import { getSummary } from "../utils/finance";
import SummaryCards from "../components/SummaryCard";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import MonthlyTrendChart from "../components/MontlyCharts";
import CategoryBreakdownChart from "../components/CategoryChartBreakdown";
import RecentTransactions from "../components/RecentTransactions";

export default function Dashboard() {
    const { transactions } = useApp();
    const summary = getSummary(transactions);

    return (
        <div className="p-6">
            <SummaryCards summary={summary} />
            <span className="block text-xl mt-4">Insight</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                    <IncomeExpenseChart />
                </div>
                <div>
                    <MonthlyTrendChart />
                </div>
                <div>
                    <CategoryBreakdownChart />
                </div>
            </div>

            <div className="mt-6 ">
                <RecentTransactions transactions={transactions} />
            </div>
            
        </div>

        
    )
}