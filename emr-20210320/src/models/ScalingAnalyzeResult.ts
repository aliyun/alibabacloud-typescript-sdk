// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScalingAnalyzeResult extends $dara.Model {
  /**
   * @remarks
   * The actual resource utilization.
   * 
   * @example
   * 0.12
   */
  actualUsage?: number;
  /**
   * @remarks
   * The ideal resource usage.
   * 
   * @example
   * 0.12
   */
  idealUsage?: number;
  /**
   * @remarks
   * The number of released cores for fixed resources (non-master).
   * 
   * @example
   * 1
   */
  releaseCores?: number;
  /**
   * @remarks
   * The number of reserved cores for fixed resources (non-master).
   * 
   * @example
   * 1
   */
  reservedCores?: number;
  static names(): { [key: string]: string } {
    return {
      actualUsage: 'ActualUsage',
      idealUsage: 'IdealUsage',
      releaseCores: 'ReleaseCores',
      reservedCores: 'ReservedCores',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actualUsage: 'number',
      idealUsage: 'number',
      releaseCores: 'number',
      reservedCores: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

