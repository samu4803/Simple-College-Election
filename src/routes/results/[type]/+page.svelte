<script>
  let { data } = $props();
  let winner = data.winner == null ? null : JSON.parse(data.winner);
  let results = data.results == null ? null : JSON.parse(data.results);
</script>

<main>
  {#if winner == null}
    there are no winners
  {:else}
    <div class="winner">
      <div>
        {winner.name}({winner.number})
      </div>
      <div>
        Votes:{winner.vote}
      </div>
    </div>
  {/if}
  {#if results == null}
    there are no results
  {:else}
    <div class="parties">
      {#each results as parties}
        <div class="party">
          <div>
            {parties.name}({parties.number})
          </div>
          <div>
            Votes:{parties.vote}
          </div>
        </div>
      {/each}
    </div>
  {/if}
</main>

<style>
  @property --rotate {
    syntax: "<angle>";
    initial-value: 0deg;
    inherits: false;
  }
  main {
    width: 100vw;
    height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    flex-wrap: wrap;
    background: rgb(255, 178, 0);
    background: linear-gradient(
      45deg,
      rgba(255, 178, 0, 1) 0%,
      rgba(217, 22, 86, 1) 100%
    );
    color: white;
    font-size: 5rem;
    overflow: hidden;
    perspective: 1000px;
    transform-style: preserve-3d;
  }
  .winner {
    background: rgb(68,9,65);
background: linear-gradient(var(--rotate), rgb(99, 13, 94) 0%, rgba(255,44,243,1) 100%);
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    font-size: 2rem;
    width: 12rem;
    height: 12rem;
    border-radius: 2rem;
    box-shadow: 2px 2px 12px black;
    animation: spin 2s linear infinite;
  }
  @keyframes spin {
  0% {
    --rotate: 0deg;
  }
  100% {
    --rotate: 360deg;
  }
}
  .winner div:first-child {
    font-size: 1em;
  }
  .winner div:last-child {
    font-size: 1.5em;
    font-weight: bold;
  }
  .parties {
    width: 100%;
    height: 15rem;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: space-evenly;
    align-items: center;
    overflow-y: scroll;
    scrollbar-width: none;
  }
  .party {
    background-color: #390737ff;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    align-items: center;
    font-size: 2rem;
    width: 7rem;
    height: 7rem;
    border-radius: 1.5rem;
    box-shadow:inset 3px 3px 10px #80107CFF;
  }
  .party div:first-child {
    font-size: 0.5em;
  }
  .party div:last-child {
    font-size: 0.7em;
    font-weight: bold;
  }
</style>
