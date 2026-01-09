import { useEffect, useState } from "react";
import { Provider, useDispatch } from "react-redux";
import store from "./store";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import Header from "./components/Layout/Header";
import Container from "./components/Layout/Container";
import UserList from "./components/Users/UserList";
import FormsDemo from "./components/FormsDemo";
import { setLoading, setUsers, setError } from "./store/slices/usersSlice";
import * as userService from "./services/userService";

type Tab = "users" | "forms";

function AppContent() {
  const [activeTab, setActiveTab] = useState<Tab>("users");
  const dispatch = useDispatch();

  useEffect(() => {
    const loadUsers = async () => {
      dispatch(setLoading(true));
      try {
        const users = await userService.fetchUsers();
        dispatch(setUsers(users));
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Failed to fetch users";
        dispatch(setError(message));
      }
    };
    loadUsers();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header />

      {/* Tabs Section Below Header */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-14">
            {/* Tab Buttons */}
            <div className="flex gap-1">
              <button
                onClick={() => setActiveTab("users")}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "users"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                User Management
              </button>
              <button
                onClick={() => setActiveTab("forms")}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === "forms"
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                }`}
              >
                Forms Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <Container>
          {activeTab === "users" ? <UserList /> : <FormsDemo />}
        </Container>
      </div>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <Container>
          <div className="py-6 text-center text-sm text-gray-600">
            <p>User Management Application</p>
          </div>
        </Container>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <AppContent />
      </Provider>
    </ErrorBoundary>
  );
}

export default App;
