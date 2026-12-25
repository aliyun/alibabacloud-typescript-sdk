// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentInvestigationsRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the incident. You can obtain this value from the response of the ListIncidents operation.
   * 
   * @example
   * 85ea4241-798f-4684-a876-65d4f0c3****
   */
  incidentUuid?: string;
  /**
   * @remarks
   * The language of the returned message. Valid values: zh: Chinese. en: English. Explicitly specify this parameter.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The reserved maximum number of records to return in a single query. The current query returns a maximum of 100 records. You can omit this parameter.
   * 
   * @example
   * 100
   * 
   * **if can be null:**
   * true
   */
  maxResults?: number;
  /**
   * @remarks
   * The reserved pagination token. The current query does not support using this token to retrieve the next page. You can omit this parameter.
   * 
   * @example
   * AAAAASLVeIxed4466E0LVmGkzwS6hJKd9DGVGMDRM6Lu****
   */
  nextToken?: string;
  /**
   * @remarks
   * The reserved page number parameter. Default value: 1. The current query does not paginate by page number. You can omit this parameter.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The reserved number of records per page. Default value: 100. Maximum value: 100. The current query does not adjust the number of returned records based on this parameter. You can omit this parameter.
   * 
   * @example
   * 100
   */
  pageSize?: number;
  /**
   * @remarks
   * The region where the data management center of Cloud Threat Detection and Response (CTDR) is located. Use cn-hangzhou for the Chinese mainland and ap-southeast-1 for regions outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The UID of the member accounts specified when the administrator switches to the member accounts view.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      incidentUuid: 'IncidentUuid',
      lang: 'Lang',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      incidentUuid: 'string',
      lang: 'string',
      maxResults: 'number',
      nextToken: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

