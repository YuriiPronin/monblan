import { GlobalStyle } from "./app/GlobalStyle";
import { PageShell, TopDecoration, BottomDecoration } from "./app/PageShell";
import { PageContainer } from "./shared/ui/PageContainer";

import TopDecor from "./images/decorative/top.png";
import BottomDecor from "./images/decorative/bottom.png";

import PageTop from "./components/PageTop/PageTop";
import GalleryPage from "./pages/GalleryPage/GalleryPage";

function App() {
  return (
    <>
      <>
        <GlobalStyle />

        <PageShell>
          <TopDecoration src={TopDecor} alt="decortion image" />
          <BottomDecoration src={BottomDecor} alt="decortion image" />

          <PageTop />

          <PageContainer>
            <GalleryPage />
          </PageContainer>
        </PageShell>
      </>
    </>
  );
}

export default App;
