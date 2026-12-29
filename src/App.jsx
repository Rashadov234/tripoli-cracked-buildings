import { useEffect, useRef, useState } from 'react';
import BuildingDialog from './components/BuildingDialog.jsx';
import { BuildingIconSprite } from './components/BuildingIcon.jsx';
import Hero from './components/Hero.jsx';
import MapSection from './components/MapSection.jsx';
import Register from './components/Register.jsx';
import { neighbourhoodsById } from './data/neighbourhoods.js';
import { topicsById } from './data/topics.js';
import { prefersReducedMotion } from './lib/motion.js';
import { MAP_HASH, REGISTER_HASH, readRoute } from './lib/route.js';

/*
 * App owns the state shared between sections:
 *   route    - where the reader is on the page, read from the address (see lib/route.js)
 *   topicId  - the topic lit up on the map, or null
 *   openFile - the building file open in the dialog, or null:
 *              { building, buildings, entrance }
 *              `buildings` is the list the arrows step through,
 *              `entrance` says how the drawing animates in.
 *
 * The register sits at the end of the page, below the map.
 */
export default function App() {
  const [route, setRoute] = useState(readRoute);
  const [topicId, setTopicId] = useState(null);
  const [openFile, setOpenFile] = useState(null);

  const mapSectionRef = useRef(null);
  const previousPageRef = useRef(null);

  const neighbourhood = neighbourhoodsById[route.neighbourhoodId] ?? null;
  const topic = topicsById[topicId] ?? null;

  const scrollIntoView = (element) => {
    element.scrollIntoView({
      block: 'start',
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };
  const scrollToMap = () => scrollIntoView(mapSectionRef.current);

  useEffect(() => {
    const handleHashChange = () => {
      const nextRoute = readRoute();
      setRoute(nextRoute);
      setOpenFile(null);

      // Drop the topic if the neighbourhood being entered has no match for it.
      const entered = neighbourhoodsById[nextRoute.neighbourhoodId];
      if (entered) {
        setTopicId((id) => (id && entered.buildings.some(topicsById[id].matches) ? id : null));
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Put the reader in the right place after each navigation.
  useEffect(() => {
    const isFirstLoad = previousPageRef.current === null;
    previousPageRef.current = route.page;

    if (route.page === 'register') {
      // On first load the browser has already jumped to the register by its id.
      if (!isFirstLoad) scrollIntoView(document.getElementById('register'));
      return;
    }
    if (isFirstLoad && !route.neighbourhoodId) return;

    const isMapAboveScreen = mapSectionRef.current.getBoundingClientRect().top < 0;
    if (route.neighbourhoodId || isMapAboveScreen) scrollToMap();
  }, [route]);

  const showTopicOnMap = (id) => {
    setTopicId(id);
    if (window.location.hash && window.location.hash !== MAP_HASH) {
      window.location.hash = MAP_HASH;
    }
    // Wait for the map to be on screen before scrolling to it.
    setTimeout(scrollToMap, 30);
  };

  /** Moves to the map or the register, scrolling there even if the address is already set. */
  const goTo = (hash) => {
    if (window.location.hash !== hash) window.location.hash = hash;
    const target =
      hash === REGISTER_HASH ? document.getElementById('register') : mapSectionRef.current;
    setTimeout(() => scrollIntoView(target), 30);
  };

  const toggleTopic = (id) => setTopicId((current) => (current === id ? null : id));

  /** `originRect` is where the clicked icon sits; the large drawing grows out of it. */
  const openBuilding = (building, buildings, originRect) => {
    setOpenFile({ building, buildings, entrance: { type: 'grow', originRect } });
  };

  /** `direction` is 1 for the next building and -1 for the previous one. */
  const stepBuilding = (direction) => {
    setOpenFile(({ building, buildings }) => {
      const nextIndex = buildings.indexOf(building) + direction;
      return {
        building: buildings.at(nextIndex % buildings.length),
        buildings,
        entrance: { type: 'slide', direction },
      };
    });
  };

  return (
    <>
      <div className="top-strip" />
      <Hero activeTopicId={topicId} onShowTopic={showTopicOnMap} onGoTo={goTo} />

      <main>
        <MapSection
          ref={mapSectionRef}
          neighbourhood={neighbourhood}
          topic={topic}
          onToggleTopic={toggleTopic}
          onOpenBuilding={openBuilding}
        />
        <Register onOpenBuilding={openBuilding} />
      </main>

      {openFile && (
        <BuildingDialog
          {...openFile}
          onStep={stepBuilding}
          onShowTopic={showTopicOnMap}
          onClose={() => setOpenFile(null)}
        />
      )}
      <BuildingIconSprite />
    </>
  );
}
