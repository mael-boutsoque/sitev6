import { AnimatedLogo } from '@/components/animated-logo'
import { AppSidebar } from '@/components/app-sidebar'
import { CarouselSection } from '@/components/carousel-section'
import { ExperiencesSection } from '@/components/experiences-section'
import { Footer2 } from '@/components/footer2'
import { HeroSection } from '@/components/hero-section'
import { SkillsSection } from '@/components/skills-section'
import { ThemeProvider } from '@/components/theme-provider'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import {
  footerLegalLinks,
  footerSections,
  getText,
  publicUrl,
  siteTitle,
} from '@/data/content'

function App() {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <SidebarProvider defaultOpen={false}>
        <AppSidebar />
        {/* On phones the sidebar is a sheet: this floating button opens it. */}
        <SidebarTrigger
          aria-label="Ouvrir la navigation"
          className="fixed top-3 left-3 z-40 border bg-background/90 shadow-sm backdrop-blur md:hidden"
        />
        <SidebarInset id="top" className="min-w-0">
          <div className="min-w-0 flex-1">
            <HeroSection />
            <SkillsSection />
            <div className="border-t">
              <CarouselSection />
            </div>
            <div className="border-t bg-muted/20">
              <ExperiencesSection />
            </div>
            <Footer2
              className="border-t"
              logo={{
                url: '#top',
                src: publicUrl('logo_no_bg.svg'),
                alt: siteTitle,
                title: siteTitle,
              }}
              logoNode={<AnimatedLogo className="size-10" />}
              description={getText('footer.description')}
              sections={footerSections}
              copyright={getText('footer.copyright')}
              legalLinks={footerLegalLinks}
            />
          </div>
        </SidebarInset>
        </SidebarProvider>
      </TooltipProvider>
    </ThemeProvider>
  )
}

export default App
