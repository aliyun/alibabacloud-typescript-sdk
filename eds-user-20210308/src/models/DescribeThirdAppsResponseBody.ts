// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ThirdApp } from "./ThirdApp";


export class DescribeThirdAppsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of third-party applications that meet the query conditions.
   */
  apps?: ThirdApp[];
  /**
   * @remarks
   * The unique ID of the request.
   * 
   * @example
   * 1CBAFFAB-B697-4049-A9B1-67E1FC5F****
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of entries that meet the query conditions.
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      apps: 'Apps',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apps: { 'type': 'array', 'itemType': ThirdApp },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.apps)) {
      $dara.Model.validateArray(this.apps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

