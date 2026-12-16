// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PaiDashboardImportMountSummary extends $dara.Model {
  /**
   * @remarks
   * The number of read-only mounts.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The publish status of the import configuration.
   * 
   * @example
   * Published
   */
  status?: string;
  /**
   * @remarks
   * The types of mounted datasets.
   * 
   * @example
   * ["nas"]
   */
  types?: string[];
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      status: 'Status',
      types: 'Types',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      status: 'string',
      types: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.types)) {
      $dara.Model.validateArray(this.types);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

