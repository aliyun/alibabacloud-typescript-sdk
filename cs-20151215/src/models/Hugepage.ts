// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class Hugepage extends $dara.Model {
  /**
   * @remarks
   * The amount of time that khugepaged waits before retrying after failing to allocate a large page. Unit: milliseconds.
   * 
   * @example
   * 120000
   */
  khugepagedAllocSleepMillisecs?: number;
  /**
   * @remarks
   * Specifies whether khugepaged is allowed to defragment memory when attempting to merge large pages. 0 indicates disabled, and 1 indicates enabled.
   * 
   * @example
   * 0
   */
  khugepagedDefrag?: number;
  /**
   * @remarks
   * The number of memory pages that khugepaged scans in each cycle. Unit: pages.
   * 
   * @example
   * 4096
   */
  khugepagedPagesToScan?: number;
  /**
   * @remarks
   * The wait time between two scan cycles of khugepaged. Unit: milliseconds.
   * 
   * @example
   * 10000
   */
  khugepagedScanSleepMillisecs?: number;
  /**
   * @remarks
   * The memory defragmentation policy used when allocating transparent huge pages. For example, `madvise` indicates that synchronous defragmentation is performed only on memory regions marked by applications with `MADV_HUGEPAGE`.
   * 
   * @example
   * madvise
   */
  transparentDefrag?: string;
  /**
   * @remarks
   * The enablement mode for transparent huge pages. For example, `always` indicates that transparent huge pages are enabled system-wide.
   * 
   * @example
   * always
   */
  transparentEnabled?: string;
  static names(): { [key: string]: string } {
    return {
      khugepagedAllocSleepMillisecs: 'khugepagedAllocSleepMillisecs',
      khugepagedDefrag: 'khugepagedDefrag',
      khugepagedPagesToScan: 'khugepagedPagesToScan',
      khugepagedScanSleepMillisecs: 'khugepagedScanSleepMillisecs',
      transparentDefrag: 'transparentDefrag',
      transparentEnabled: 'transparentEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      khugepagedAllocSleepMillisecs: 'number',
      khugepagedDefrag: 'number',
      khugepagedPagesToScan: 'number',
      khugepagedScanSleepMillisecs: 'number',
      transparentDefrag: 'string',
      transparentEnabled: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

