export const groups=["Bäume und Sträucher","Blumen und Wildpflanzen","Gräser, Farne und Moose","Vögel","Säugetiere","Pilze","Schmetterlinge","Weitere Insekten","Amphibien und Reptilien","Fische","Weitere Tiere"];
export const species=[
["rotbuche","Rotbuche","Fagus sylvatica","Oval, leicht gewellt","Glatte graue Rinde","Bucheckern"],
["stieleiche","Stieleiche","Quercus robur","Rund gelappt, kurzer Blattstiel","Im Alter tief gefurcht","Lang gestielte Eicheln"],
["hainbuche","Hainbuche","Carpinus betulus","Doppelt gesägt","Grau, oft muskulös","Nüsschen mit dreilappigen Tragblättern"],
["bergahorn","Bergahorn","Acer pseudoplatanus","Fünflappig","Im Alter schuppig","Paarige Flügelfrüchte"],
["birke","Hängebirke","Betula pendula","Dreieckig, gesägt","Weiß mit dunklen Rissen","Geflügelte Nüsschen"],
["esche","Gemeine Esche","Fraxinus excelsior","Unpaarig gefiedert","Grau, später rissig","Geflügelte Nussfrüchte"],
["fichte","Fichte","Picea abies","Spitze vierkantige Nadeln","Schuppig","Hängende Zapfen"],
["tanne","Weißtanne","Abies alba","Flache Nadeln, unten zwei helle Streifen","Hellgrau","Aufrechte Zapfen"],
["kiefer","Waldkiefer","Pinus sylvestris","Zwei Nadeln je Bündel","Oben oft orange","Eiförmige Zapfen"],
["hasel","Hasel","Corylus avellana","Rundlich, herzförmiger Grund","Graubraun","Haselnüsse"],
["holunder","Schwarzer Holunder","Sambucus nigra","Gegenständig, gefiedert","Zweige mit weißem Mark","Schwarze Steinfrüchte"],
["schlehe","Schlehe","Prunus spinosa","Klein, oval, gesägt","Dornige Zweige","Blau bereifte Steinfrüchte"]
].map(([id,name,scientific,leaf,bark,fruit])=>({id,name,scientific,group:groups[0],features:{"Blätter / Nadeln":leaf,"Rinde / Zweige":bark,"Früchte / Zapfen":fruit}}));