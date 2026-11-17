const DesignContent=(()=>{
  function applyLayout(sections,recommendations,createSection,canonicalHeading){
    const remaining=[...sections],ordered=[];
    for(const recommendation of recommendations){
      const matches=remaining.filter(section=>section.type===recommendation.type&&
        (section.sectionKey===recommendation.key||canonicalHeading(section.title)===recommendation.title));
      if(!matches.length)matches.push(createSection(recommendation.title,recommendation.type));
      for(const section of matches){
        const index=remaining.indexOf(section);
        if(index!==-1)remaining.splice(index,1);
        ordered.push({...section,sectionKey:recommendation.key,...recommendation.layout});
      }
    }
    return [...ordered,...remaining];
  }
  return {applyLayout};
})();
