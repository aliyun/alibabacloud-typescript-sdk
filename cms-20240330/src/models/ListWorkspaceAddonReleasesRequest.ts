// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListWorkspaceAddonReleasesRequest extends $dara.Model {
  /**
   * @remarks
   * The list of add-on names to query. You can specify 1 to 50 unique names.
   * 
   * This parameter is required.
   * 
   * @example
   * ["cloud-acs-ecs-monitor"]
   */
  addonName?: string[];
  /**
   * @remarks
   * The environment type. You can specify only one environment type per query. All returned releases belong to this environment type.
   * 
   * This parameter is required.
   * 
   * @example
   * Cloud
   */
  envType?: string;
  /**
   * @remarks
   * The maximum number of releases to return on each page. If this parameter is omitted or set to 0, the default value 100 is used. The maximum value is 1000.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Do not specify this parameter for the first request. For subsequent requests, use the nextToken value returned from the previous page. An empty response indicates that no more pages are available. The example only shows the format. Do not construct the token manually.
   * 
   * @example
   * MDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDowLjE2NS4w
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      addonName: 'addonName',
      envType: 'envType',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addonName: { 'type': 'array', 'itemType': 'string' },
      envType: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addonName)) {
      $dara.Model.validateArray(this.addonName);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

