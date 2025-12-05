import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Building2,
  Settings,
  Users,
  Building,
  FileText,
  FileCheck,
  Wrench,
  ShieldCheck,
  DollarSign,
  BarChart3,
  UserCircle2
} from 'lucide-react';

/**
 * Creates the navigation configuration for the sidebar
 * @param {Object} options - Configuration options
 * @param {Function} options.isAdmin - Function to check if user is admin
 * @param {boolean} options.toolsExpanded - Whether Tools menu is expanded
 * @param {Function} options.setToolsExpanded - Function to toggle Tools menu
 * @param {boolean} options.adminExpanded - Whether Administration menu is expanded
 * @param {Function} options.setAdminExpanded - Function to toggle Administration menu
 * @returns {Array} Navigation configuration array
 */
export const getNavigationConfig = ({
  isAdmin,
  toolsExpanded,
  setToolsExpanded,
  adminExpanded,
  setAdminExpanded
}) => {
  const baseNavigation = [
    { id: 'projects', name: 'Projects', icon: Building2 },
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'reports', name: 'Reports', icon: BarChart3 },
    { id: 'payments-in', name: 'Payments In', icon: TrendingUp },
    { id: 'payments-out', name: 'Payments Out', icon: TrendingDown },
    { id: 'parties', name: 'Parties', icon: UserCircle2 }, // Changed from Users to UserCircle2
    { id: 'pricing', name: 'Pricing', icon: DollarSign },
    {
      id: 'tools',
      name: 'Tools',
      icon: Wrench,
      isExpandable: true,
      isExpanded: toolsExpanded,
      onExpand: () => setToolsExpanded(!toolsExpanded),
      children: [
        { id: 'invoices', name: 'Invoices', icon: FileText },
        { id: 'quotations', name: 'Quotations', icon: FileCheck },
        { id: 'departments', name: 'Departments', icon: Building }
      ]
    },
    { id: 'settings', name: 'Settings', icon: Settings } // Standalone Settings for all users
  ];

  // Add Administration section only for admins
  if (isAdmin()) {
    baseNavigation.push({
      id: 'administration',
      name: 'Administration',
      icon: ShieldCheck, // Fixed: was Users in Bootstrap
      isExpandable: true,
      isExpanded: adminExpanded,
      onExpand: () => setAdminExpanded(!adminExpanded),
      children: [
        { id: 'user-management', name: 'User Management', icon: Users },
        { id: 'company-profile', name: 'Company Profile', icon: Building }
      ]
    });
  }

  return baseNavigation;
};