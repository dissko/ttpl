<script>
	import ThemeDropdown from "$lib/components/nav/ThemeDropdown.svelte";
	import AboutDropdown from "$lib/components/nav/AboutDropdown.svelte";
     import NatureDropdown from "$lib/components/nav/NatureDropdown.svelte";
          import ActivitiesDropdown from "$lib/components/nav/ActivitiesDropdown.svelte";
                    import CommunityDropdown from "$lib/components/nav/CommunityDropdown.svelte";
</script>

<!-- Mobile Navbar -->
<nav class="navbar bg-base-300 justify-between md:justify-center">
	<!-- Logo -->
	<a class="btn btn-ghost text-lg" href="/" style="height:fit-content">
		<img alt="Logo" src="/logo.png" class="w-4" style="height: 100px; width:auto;" />
	</a>

	<!-- Hamburger Menu -->
	<div class="dropdown dropdown-end md:hidden">
		<button tabIndex="0" class="btn btn-ghost" aria-label="Menu">
			<i class="fa-solid fa-bars text-xl"></i>
		</button>

		<ul tabIndex="0" class="dropdown-content menu bg-base-200 rounded-box z-[1] w-64 gap-2 p-4 shadow">
            <!-- "Special"  Catalogue Button Button -->
            <li>
                <a href="https://olsn.ent.sirsidynix.net/client/en_US/tyendinaga/" class="btn btn-primary">
                    Online Catalogue
                </a>
            </li>

   
            <li><a href="/">Home</a></li>
			<li>
				<AboutDropdown />
			</li>
               <li>
                <ActivitiesDropdown />
            </li>
                        <li>
                <CommunityDropdown />
            </li>
            <li>
                <NatureDropdown />
            </li>
			<li><a href="/resources">Resources</a></li>
			<li><a href="/contact">Contact</a></li>
			<!-- "Special" Book Request Button -->
			<li>
				<a href="/request" class="btn btn-primary">
					Book Request
				</a>
			</li>
		</ul>
	</div>
</nav>

<!-- Desktop Navbar -->
<nav class="bg-base-200 hidden justify-center md:flex py-2">
	<div class="hidden gap-2 md:flex">
        <!-- "Special" Catalogue Button on Desktop -->
        <a class="btn btn-primary ml-2 btn-sm" href="https://olsn.ent.sirsidynix.net/client/en_US/tyendinaga/">Online Catalogue</a>

  
        <a class="btn btn-ghost btn-sm" href="/">Home</a>
		<AboutDropdown />
          <ActivitiesDropdown />
          
                      <CommunityDropdown />
            <NatureDropdown />
		<a class="btn btn-ghost btn-sm" href="/resources">Resources</a>
		<a class="btn btn-ghost btn-sm" href="/contact">Contact</a>
		<!-- "Special" Book Request Button on Desktop -->
		<a class="btn btn-primary ml-2 btn-sm" href="/request">Book Request</a>
	</div>
</nav>
