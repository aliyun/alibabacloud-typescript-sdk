// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListSnapshotsRequestResourceTags extends $dara.Model {
  /**
   * @remarks
   * The tag key.
   * 
   * @example
   * env
   */
  key?: string;
  /**
   * @remarks
   * The tag value.
   * 
   * @example
   * prod
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'key',
      value: 'value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListSnapshotsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of entries to return per page. Default value: 20. Maximum value: 100.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The snapshot name filter. The matching rules are the same as the name parameter of the E2B list API, which is applied as a post-query filter.
   * 
   * @example
   * deps-ready
   */
  name?: string;
  /**
   * @remarks
   * The pagination cursor. Omit this parameter for the first query. For subsequent queries, use the nextToken returned from the previous page.
   * 
   * @example
   * AAAAAV3MpHK1AP0oL2eJ2pK6
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource group ID. This parameter is active only when teamID is also specified. It performs an exact match on the resource group projection written during creation.
   * 
   * @example
   * rg-acfmzabcdefg
   */
  resourceGroupID?: string;
  /**
   * @remarks
   * The resource tag filter conditions. Pass a single JSON array string to match user tag keys and values.
   */
  resourceTags?: ListSnapshotsRequestResourceTags[];
  /**
   * @remarks
   * The source sandbox ID. Performs an exact match on the source sandbox from which the snapshot was created.
   * 
   * @example
   * sbx-0123456789abcdef
   */
  sandboxID?: string;
  /**
   * @remarks
   * The team ID. If specified, only snapshots under this team are returned. If omitted, snapshots are listed within the account scope.
   * 
   * @example
   * team-0123456789abcdef
   */
  teamID?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      resourceGroupID: 'resourceGroupID',
      resourceTags: 'resourceTags',
      sandboxID: 'sandboxID',
      teamID: 'teamID',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      resourceGroupID: 'string',
      resourceTags: { 'type': 'array', 'itemType': ListSnapshotsRequestResourceTags },
      sandboxID: 'string',
      teamID: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceTags)) {
      $dara.Model.validateArray(this.resourceTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

