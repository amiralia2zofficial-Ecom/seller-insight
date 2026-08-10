import { useState } from "react";
import {
  LayoutDashboard,
  IndianRupee,
  Package,
  CreditCard,
  TrendingUp,
  TrendingDown,
  RotateCcw,
  Megaphone,
  Wallet,
  Search,
  Bell,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  positive?: boolean;
  icon: React.ReactNode;
};

function StatCard({
  title,
  value,
  change,
  positive = true,
  icon,
}: StatCardProps) {
  return (
    <div className="stat-card">
      <div className="stat-top">
        <span>{title}</span>
        <div className="stat-icon">{icon}</div>
      </div>

      <div className="stat-value">{value}</div>

      <div className={positive ? "change positive" : "change negative"}>
        {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
        {change}
        <span>vs last month</span>
      </div>
    </div>
  );
}

function App() {
  const [activeMenu, setActiveMenu] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: <LayoutDashboard size={19} /> },
    { name: "P&L Analysis", icon: <TrendingUp size={19} /> },
    { name: "SKU Profitability", icon: <Package size={19} /> },
    { name: "Payment Reconciliation", icon: <CreditCard size={19} /> },
    { name: "Sales & Returns", icon: <RotateCcw size={19} /> },
    { name: "Ads Expense", icon: <Megaphone size={19} /> },
    { name: "Payouts", icon: <Wallet size={19} /> },
  ];

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">S</div>
          <div>
            <div className="brand-name">SellerInsight</div>
            <div className="brand-subtitle">Meesho Seller Analytics</div>
          </div>
        </div>

        <div className="menu-label">MAIN MENU</div>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${
                activeMenu === item.name ? "active" : ""
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              {item.icon}
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="storage-card">
            <div className="storage-title">Data Storage</div>
            <div className="storage-status">
              <span className="status-dot"></span>
              Local database ready
            </div>
            <div className="storage-bar">
              <div className="storage-progress"></div>
            </div>
            <div className="storage-text">Reports will be stored securely</div>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <div className="breadcrumb">SellerInsight / Dashboard</div>
            <h1>Business Dashboard</h1>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search SKU, order..." />
            </div>

            <button className="icon-button">
              <Bell size={19} />
            </button>

            <button className="profile">
              <div className="avatar">AA</div>
              <div className="profile-text">
                <strong>Seller Account</strong>
                <span>Meesho</span>
              </div>
              <ChevronDown size={16} />
            </button>
          </div>
        </header>

        <section className="content">
          <div className="welcome-row">
            <div>
              <h2>July 2026 Overview</h2>
              <p>
                Your business performance, payments and profitability at a
                glance.
              </p>
            </div>

            <button className="date-button">
              01 Jul 2026 — 31 Jul 2026
              <ChevronDown size={16} />
            </button>
          </div>

          <div className="stats-grid">
            <StatCard
              title="Total Sales"
              value="₹3,65,534"
              change="+12.4%"
              icon={<IndianRupee size={19} />}
            />

            <StatCard
              title="Total Orders"
              value="2,200"
              change="+8.7%"
              icon={<Package size={19} />}
            />

            <StatCard
              title="Net Payout"
              value="₹1,33,065"
              change="+5.2%"
              icon={<Wallet size={19} />}
            />

            <StatCard
              title="Returns / RTO"
              value="296"
              change="-4.1%"
              positive={true}
              icon={<RotateCcw size={19} />}
            />
          </div>

          <div className="dashboard-grid">
            <section className="panel sales-panel">
              <div className="panel-header">
                <div>
                  <h3>Sales Performance</h3>
                  <p>Monthly sales overview</p>
                </div>

                <select defaultValue="sales">
                  <option value="sales">Sales</option>
                  <option value="orders">Orders</option>
                  <option value="payout">Payout</option>
                </select>
              </div>

              <div className="chart">
                <div className="y-labels">
                  <span>₹40K</span>
                  <span>₹30K</span>
                  <span>₹20K</span>
                  <span>₹10K</span>
                  <span>₹0</span>
                </div>

                <div className="chart-area">
                  <div className="grid-line line-1"></div>
                  <div className="grid-line line-2"></div>
                  <div className="grid-line line-3"></div>
                  <div className="grid-line line-4"></div>
                  <div className="grid-line line-5"></div>

                  <svg
                    className="sales-line"
                    viewBox="0 0 700 240"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="salesGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity=".35" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0,190 C40,170 55,180 85,145 C115,110 130,135 160,120 C190,105 210,125 240,92 C270,60 300,105 330,80 C360,55 390,72 420,52 C450,32 480,70 510,58 C540,46 570,70 600,38 C630,15 660,45 700,22 L700,240 L0,240 Z"
                      fill="url(#salesGradient)"
                    />

                    <path
                      d="M0,190 C40,170 55,180 85,145 C115,110 130,135 160,120 C190,105 210,125 240,92 C270,60 300,105 330,80 C360,55 390,72 420,52 C450,32 480,70 510,58 C540,46 570,70 600,38 C630,15 660,45 700,22"
                      fill="none"
                      stroke="#8b5cf6"
                      strokeWidth="3"
                    />
                  </svg>

                  <div className="x-labels">
                    <span>1 Jul</span>
                    <span>7 Jul</span>
                    <span>14 Jul</span>
                    <span>21 Jul</span>
                    <span>28 Jul</span>
                    <span>31 Jul</span>
                  </div>
                </div>
              </div>
            </section>

            <section className="panel payout-panel">
              <div className="panel-header">
                <div>
                  <h3>Payment Reconciliation</h3>
                  <p>Where your money is</p>
                </div>

                <CreditCard size={20} />
              </div>

              <div className="payout-item">
                <div>
                  <span>Sales Value</span>
                  <strong>₹1,63,676</strong>
                </div>
                <div className="payout-badge blue">Gross</div>
              </div>

              <div className="payout-item">
                <div>
                  <span>Payout Settled</span>
                  <strong>₹77,096</strong>
                </div>
                <div className="payout-badge green">Settled</div>
              </div>

              <div className="payout-item">
                <div>
                  <span>Payout Pending</span>
                  <strong>₹55,969</strong>
                </div>
                <div className="payout-badge orange">Pending</div>
              </div>

              <div className="payout-item">
                <div>
                  <span>Returns Shipping</span>
                  <strong className="loss">-₹20,893</strong>
                </div>
                <div className="payout-badge red">Cost</div>
              </div>

              <div className="payout-footer">
                <span>Expected Final Payout</span>
                <strong>₹1,33,065</strong>
              </div>
            </section>
          </div>

          <section className="panel sku-panel">
            <div className="panel-header">
              <div>
                <h3>SKU Profitability</h3>
                <p>Products that make or lose money</p>
              </div>

              <button className="view-button">View All SKUs</button>
            </div>

            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Orders</th>
                    <th>Sales</th>
                    <th>Returns</th>
                    <th>Ads Cost</th>
                    <th>Net Profit</th>
                    <th>Margin</th>
                  </tr>
                </thead>

                <tbody>
                  <tr>
                    <td>
                      <strong>HAIR-0032</strong>
                      <span>Hair Accessories</span>
                    </td>
                    <td>624</td>
                    <td>₹78,420</td>
                    <td>42</td>
                    <td>₹4,820</td>
                    <td className="profit">₹18,640</td>
                    <td>
                      <span className="margin good">23.8%</span>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <strong>HAIR-0020</strong>
                      <span>Hair Clips</span>
                    </td>
                    <td>418</td>
                    <td>₹51,300</td>
                    <td>29</td>
                    <td>₹3,140</td>
                    <td className="profit">₹11,250</td>
                    <td>
                      <span className="margin good">21.9%</span>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <strong>HAIR-0040</strong>
                      <span>Hair Pins</span>
                    </td>
                    <td>306</td>
                    <td>₹38,750</td>
                    <td>18</td>
                    <td>₹2,450</td>
                    <td className="profit">₹7,980</td>
                    <td>
                      <span className="margin good">20.6%</span>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <strong>ORG-BLACK-18</strong>
                      <span>Car Organizer</span>
                    </td>
                    <td>192</td>
                    <td>₹28,640</td>
                    <td>31</td>
                    <td>₹4,600</td>
                    <td className="loss">-₹1,240</td>
                    <td>
                      <span className="margin bad">-4.3%</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <div className="bottom-grid">
            <section className="panel health-panel">
              <div className="panel-header">
                <div>
                  <h3>Business Health</h3>
                  <p>Important things requiring attention</p>
                </div>
              </div>

              <div className="health-row">
                <div className="health-icon warning">!</div>
                <div>
                  <strong>Payment mismatch detected</strong>
                  <p>₹8,420 needs reconciliation</p>
                </div>
                <ChevronDown size={17} />
              </div>

              <div className="health-row">
                <div className="health-icon success">✓</div>
                <div>
                  <strong>Sales reports uploaded</strong>
                  <p>July 2026 data is ready</p>
                </div>
                <ChevronDown size={17} />
              </div>

              <div className="health-row">
                <div className="health-icon danger">↓</div>
                <div>
                  <strong>High return SKU</strong>
                  <p>ORG-BLACK-18 has 16.1% returns</p>
                </div>
                <ChevronDown size={17} />
              </div>
            </section>

            <section className="panel expense-panel">
              <div className="panel-header">
                <div>
                  <h3>Expense Summary</h3>
                  <p>July 2026</p>
                </div>
              </div>

              <div className="expense-row">
                <span>
                  <Megaphone size={16} />
                  Ads + GST
                </span>
                <strong>₹7,545</strong>
              </div>

              <div className="expense-row">
                <span>
                  <RotateCcw size={16} />
                  Return Shipping
                </span>
                <strong>₹20,893</strong>
              </div>

              <div className="expense-row">
                <span>
                  <TrendingDown size={16} />
                  Exchange Shipping
                </span>
                <strong>₹471</strong>
              </div>

              <div className="expense-total">
                <span>Total Expenses</span>
                <strong>₹28,909</strong>
              </div>
            </section>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;