# Performance & Target Hardware

- **Targets**: Windows 11, Intel Core i5, 8 GB RAM, integrated graphics, mid-range Android smartphones, offline play.
- **Optimizations Implemented**:
  - Zero-dependency `src/core/` modules keep memory & bundle footprint minimal.
  - Bounded transaction/ledger/payslip/log history arrays prevent unbounded memory growth during 100-year runs.
  - `SaveManager` schedules writes via `requestIdleCallback` with immediate `visibilitychange` flush.
  - Full 100-year headless simulation completes in < 1 second under Node 22 + `tsx`.
- **Planned Optimizations**: Lazy-load heavy feature modals (`React.lazy` + `Suspense`) and virtualize very long lists during modular extraction.
