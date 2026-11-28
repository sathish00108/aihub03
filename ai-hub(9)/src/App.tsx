import React, { useEffect, useState } from 'react';
import { ShieldCheck, HeartHandshake, ArrowUpRight, RefreshCw } from 'lucide-react';
import { ActiveTab } from './types/hub';
import { useHubStore } from './hooks/useHubStore';
import { useAdminAuth } from './context/AdminAuthContext';
import { APP_VERSION, BUILD_TIMESTAMP, forceFreshReload } from './utils/versionGuard';
import { Sidebar } from './components/Sidebar';
import { CoursesSection } from './components/CoursesSection';
import { ToolsSection } from './components/ToolsSection';
import { VideosSection } from './components/VideosSection';
import { GoalFinderSection } from './components/GoalFinderSection';
import { CompareSection } from './components/CompareSection';
import { JobSafetySection } from './components/JobSafetySection';
import { RoadmapsSection } from './components/RoadmapsSection';
import { LiveCommunityHubSection } from './components/LiveCommunityHubSection';
import { OpenBoardSection } from './components/OpenBoardSection';
import { AdminDashboard } from './components/AdminDashboard';
import { AdminAuthModal, InquiryModal, ParentsGuideModal } from './components/Modals';

export default function App() {
  const {
    state,
    addCourse,
    updateCourse,
    deleteCourse,
    addTool,
    updateTool,
    deleteTool,
    addVideo,
    updateVideo,
    deleteVideo,
    updateZoomConfig,
    updateSponsorConfig,
    addListing,
    updateListing,
    deleteListing,
    togglePinListing,
    addPost,
    togglePinPost,
    deletePost,
    upvotePost,
    toggleDayComplete,
    addInquiry,
    resetDemoData,
  } = useHubStore();

  const { isAuthorizedAdmin, adminRole, authReady } = useAdminAuth();

  const [activeTab, setActiveTab] = useState<ActiveTab>('courses');
  const [isAdminView, setIsAdminView] = useState(false);

  const [showAdminModal, setShowAdminModal] = useState(false);
  const [inquiryModalKind, setInquiryModalKind] = useState<'partner' | 'custom_setup' | null>(null);
  const [showParentsGuide, setShowParentsGuide] = useState(false);
  const [isRefreshingBuild, setIsRefreshingBuild] = useState(false);

  const handleForceFreshReload = () => {
    setIsRefreshingBuild(true);
    void forceFreshReload(APP_VERSION);
  };

  // Immediately exit admin view if user signs out or loses authorization
  useEffect(() => {
    if (authReady && !isAuthorizedAdmin && isAdminView) {
      setIsAdminView(false);
    }
  }, [authReady, isAuthorizedAdmin, isAdminView]);

  const handleOpenAdminAccess = () => {
    if (isAuthorizedAdmin) {
      setIsAdminView(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setShowAdminModal(true);
    }
  };

  const handleNavigateTab = (tab: ActiveTab) => {
    setIsAdminView(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showProtectedAdmin = isAdminView && isAuthorizedAdmin;

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Persistent Left Side Navigation (Desktop) + Slide-Over Drawer (Mobile) */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onOpenPartnerModal={() => setInquiryModalKind('partner')}
        onOpenAdminGate={handleOpenAdminAccess}
        onOpenParentsGuide={() => setShowParentsGuide(true)}
        isAdminView={showProtectedAdmin}
        isAuthorizedAdmin={isAuthorizedAdmin}
        adminRole={adminRole}
        onExitAdmin={() => setIsAdminView(false)}
        coursesCount={state.courses.length}
        toolsCount={state.tools.length}
        videosCount={state.videos.length}
        postsCount={state.posts.length}
      />

      {/* Right Main Workspace Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-9">
          {showProtectedAdmin ? (
            <AdminDashboard
              state={state}
              onAddCourse={addCourse}
              onUpdateCourse={updateCourse}
              onDeleteCourse={deleteCourse}
              onAddTool={addTool}
              onUpdateTool={updateTool}
              onDeleteTool={deleteTool}
              onAddVideo={addVideo}
              onUpdateVideo={updateVideo}
              onDeleteVideo={deleteVideo}
              onUpdateZoom={updateZoomConfig}
              onUpdateSponsor={updateSponsorConfig}
              onAddListing={addListing}
              onUpdateListing={updateListing}
              onDeleteListing={deleteListing}
              onTogglePinListing={togglePinListing}
              onTogglePinPost={togglePinPost}
              onDeletePost={deletePost}
              onResetDemoData={resetDemoData}
              onSignedOut={() => setIsAdminView(false)}
            />
          ) : (
            <>
              {activeTab === 'courses' && (
                <CoursesSection
                  courses={state.courses}
                  sponsorConfig={state.sponsorConfig}
                  zoomConfig={state.zoomConfig}
                  onNavigateTab={handleNavigateTab}
                />
              )}

              {activeTab === 'tools' && <ToolsSection tools={state.tools} />}

              {activeTab === 'videos' && <VideosSection videos={state.videos} />}

              {activeTab === 'planner' && (
                <GoalFinderSection
                  courses={state.courses}
                  tools={state.tools}
                  completedDays={state.completedDays}
                  onToggleDay={toggleDayComplete}
                />
              )}

              {activeTab === 'compare' && (
                <CompareSection courses={state.courses} tools={state.tools} />
              )}

              {activeTab === 'simulator' && (
                <JobSafetySection courses={state.courses} tools={state.tools} />
              )}

              {activeTab === 'roadmaps' && (
                <RoadmapsSection
                  courses={state.courses}
                  tools={state.tools}
                  onOpenCustomSetup={() => setInquiryModalKind('custom_setup')}
                />
              )}

              {activeTab === 'live' && (
                <LiveCommunityHubSection
                  zoomConfig={state.zoomConfig}
                  listings={state.listings}
                  onOpenCustomSetup={() => setInquiryModalKind('custom_setup')}
                  onOpenParentsGuide={() => setShowParentsGuide(true)}
                />
              )}

              {activeTab === 'community' && (
                <OpenBoardSection
                  posts={state.posts}
                  onAddPost={addPost}
                  onUpvotePost={upvotePost}
                />
              )}
            </>
          )}
        </main>

        {/* Clean Neo-Brutalist Footer */}
        <footer className="mt-10 bg-white border-t-[3px] border-black">
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex h-7 w-7 items-center justify-center bg-[#E11D48] text-white border-2 border-black font-display font-extrabold text-xs">
                  AI
                </span>
                <span className="font-display text-xl font-extrabold">AI Hub</span>
                <span
                  title={`Build timestamp: ${BUILD_TIMESTAMP}`}
                  className="font-mono text-[11px] font-bold bg-[#FFFDF9] text-black border-2 border-black px-2 py-0.5 shadow-[2px_2px_0px_0px_#000000]"
                >
                  {APP_VERSION}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-neutral-700 max-w-md">
                100% Free Official AI Courses, Tools &amp; Career Readiness for Tamil Nadu &amp;
                Pan-India learners. Zero login required to browse.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleForceFreshReload}
                disabled={isRefreshingBuild}
                title="Clear local caches & reload latest deployed version"
                className="neo-btn-sm bg-[#E0F2FE] text-black px-3 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isRefreshingBuild ? 'animate-spin' : ''}`}
                />
                <span>{isRefreshingBuild ? 'Refreshing...' : 'Force Fresh Reload'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowParentsGuide(true)}
                className="neo-btn-sm bg-[#DCFCE7] text-black px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <HeartHandshake className="w-3.5 h-3.5" />
                <span>Parents AI Guide</span>
              </button>

              <button
                type="button"
                onClick={() => setInquiryModalKind('partner')}
                className="neo-btn-sm bg-[#FACC15] text-black px-3.5 py-2 text-xs font-extrabold inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  if (showProtectedAdmin) {
                    setIsAdminView(false);
                  } else {
                    handleOpenAdminAccess();
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-extrabold text-black bg-[#FFFDF9] border-2 border-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  {showProtectedAdmin
                    ? 'Exit Admin'
                    : isAuthorizedAdmin
                    ? 'Open Admin'
                    : 'Owner Admin'}
                </span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Modals */}
      {showAdminModal && (
        <AdminAuthModal
          onClose={() => setShowAdminModal(false)}
          onSuccess={() => {
            setShowAdminModal(false);
            setIsAdminView(true);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {inquiryModalKind && (
        <InquiryModal
          kind={inquiryModalKind}
          onClose={() => setInquiryModalKind(null)}
          onSubmitInquiry={addInquiry}
        />
      )}

      {showParentsGuide && <ParentsGuideModal onClose={() => setShowParentsGuide(false)} />}
    </div>
  );
}
