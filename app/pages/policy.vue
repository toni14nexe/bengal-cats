<script setup lang="ts">
import { site } from '~/utils/site'

usePageSeo({
  title: 'Politika web stranice',
  description: 'Odricanje od odgovornosti, kolačići i izjava o zaštiti privatnosti web stranice House of Cheetah.'
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="Pravne informacije"
      title="Politika web stranice"
    />

    <section class="pb-24 sm:pb-32">
      <UContainer class="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
        <aside
          v-reveal
          class="reveal h-max rounded-3xl border border-default bg-coal p-7 lg:sticky lg:top-28"
        >
          <p class="text-xs font-bold tracking-[0.24em] text-primary uppercase">
            Pružatelj usluge
          </p>
          <address class="mt-4 space-y-1 leading-relaxed text-toned not-italic">
            <p class="font-semibold text-highlighted">
              {{ site.name }}
            </p>
            <p>{{ site.street }}</p>
            <p>{{ site.postal }} {{ site.city }}</p>
            <p>{{ site.country }}</p>
            <p class="pt-3">
              <a
                :href="`tel:${site.phone}`"
                class="hover:text-primary"
              >{{ site.phoneDisplay }}</a>
            </p>
            <p>
              <a
                :href="`mailto:${site.email}`"
                class="break-all hover:text-primary"
              >{{ site.email }}</a>
            </p>
          </address>
        </aside>

        <article
          v-reveal
          class="reveal prose-copy max-w-3xl text-toned"
        >
          <h2 class="!mt-0">
            Odricanje od odgovornosti
          </h2>

          <h3>Opće napomene</h3>
          <p>
            Zaštita vaših osobnih podataka izuzetno nam je važna. Ova web stranica koristi
            <b>samo osnovne (nužne) kolačiće</b> koji su potrebni za ispravno funkcioniranje stranice.
            Ne koriste se marketinški, analitički niti kolačići trećih strana.
          </p>

          <h3>Kolačići (Cookies)</h3>
          <p>
            Kolačići su male tekstualne datoteke koje vaš preglednik pohranjuje na vaše računalo ili
            mobilni uređaj. Koristimo isključivo nužne kolačiće koji omogućuju osnovne funkcije web
            stranice, kao što su:
          </p>
          <ul>
            <li>prikaz stranice na odabranom jeziku</li>
            <li>pamćenje postavki kolačića (npr. prihvaćanje samo nužnih)</li>
            <li>tehničko održavanje sesije korisnika</li>
          </ul>
          <p>
            Ovi kolačići ne prikupljaju osobne podatke i ne mogu vas osobno identificirati. Možete ih
            obrisati u bilo kojem trenutku putem postavki svog preglednika.
          </p>

          <h3>Odgovornost za sadržaj</h3>
          <p>
            Sadržaji na ovoj web stranici izrađeni su s najvećom pažnjom. Ipak, ne preuzimamo
            odgovornost za točnost, potpunost i ažurnost objavljenih informacija. Kao pružatelj usluge
            odgovorni smo za vlastite sadržaje na ovim stranicama u skladu s važećim zakonima Republike
            Hrvatske. Ne preuzimamo obvezu nadziranja prenesenih ili pohranjenih informacija trećih
            osoba, niti istraživanja okolnosti koje bi upućivale na nezakonitu aktivnost. U slučaju
            saznanja o mogućim povredama zakona, sporni sadržaji bit će odmah uklonjeni.
          </p>

          <h3>Odgovornost za poveznice (linkove)</h3>
          <p>
            Ova web stranica može sadržavati poveznice na vanjske internetske stranice trećih strana,
            nad čijim sadržajem nemamo utjecaja. Stoga ne preuzimamo nikakvu odgovornost za te sadržaje.
            Za sadržaj povezanih stranica odgovoran je isključivo njihov vlasnik ili administrator. U
            trenutku postavljanja poveznice provjerena je zakonitost povezanih stranica; nezakoniti
            sadržaji tada nisu bili poznati. Ako saznamo za povrede zakona, takve će poveznice odmah biti
            uklonjene.
          </p>

          <h2>Izjava o zaštiti privatnosti</h2>

          <h3>Opće napomene</h3>
          <p>
            Zaštita vaših osobnih podataka izuzetno nam je važna. Ova web stranica ne prikuplja, ne
            pohranjuje i ne obrađuje osobne podatke posjetitelja. Ne koriste se kolačići (cookies), alati
            za praćenje (npr. Google Analytics) niti dodaci društvenih mreža.
          </p>

          <h3>Zapisi poslužitelja (server log datoteke)</h3>
          <p>
            Prilikom posjete ovoj web stranici, web poslužitelj može privremeno pohraniti tehničke
            podatke (npr. IP adresu, vrstu preglednika, datum i vrijeme pristupa). Ti se podaci koriste
            isključivo radi osiguranja ispravnog rada stranice, ne koriste se za identifikaciju
            korisnika, ne prosljeđuju se trećim stranama i automatski se brišu.
          </p>

          <h3>Kontakt putem e-pošte</h3>
          <p>
            Ako nas kontaktirate putem e-pošte, vaši će se podaci koristiti isključivo za obradu vašeg
            upita i neće se prosljeđivati trećim osobama.
          </p>

          <h3>Prava korisnika</h3>
          <p>
            U svakom trenutku imate pravo zatražiti besplatnu informaciju o eventualno pohranjenim
            osobnim podacima, njihovu svrhu i izvor, kao i pravo na ispravak ili brisanje istih. Za sva
            pitanja u vezi zaštite podataka možete nas kontaktirati putem e-pošte:
            <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          </p>
        </article>
      </UContainer>
    </section>
  </div>
</template>
