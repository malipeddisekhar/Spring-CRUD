import '../css/Admin.css';

function Admin()
{
    return(
        <div className="admin-page">
            <div className="admin-container">
                <h4>Welcome to Admin Page</h4>
                <div className="admin-welcome">
                    <p>You have successfully logged in as Administrator</p>
                </div>
                <div className="admin-features">
                    <div className="feature-card">
                        <div className="feature-icon">🔐</div>
                        <div className="feature-title">Secure Access</div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">⚡</div>
                        <div className="feature-title">Fast Performance</div>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <div className="feature-title">Data Analytics</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Admin;