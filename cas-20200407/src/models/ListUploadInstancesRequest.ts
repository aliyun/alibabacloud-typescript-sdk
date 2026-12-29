// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUploadInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The status of the certificate. Valid values:
   * - **issued**: Issued.
   * - **revoked**: Revoked.
   * - **willExpire**: Expiring soon.
   * - **expired**: Expired.
   * 
   * @example
   * issued
   */
  certificateStatus?: string;
  /**
   * @remarks
   * The keyword for fuzzy match. The keyword matches domain names, instance names, or corresponding resource IDs.
   * 
   * @example
   * cert-instanceId
   */
  keyword?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token used to start the next query. An empty value indicates that no more results are available.
   * 
   * @example
   * 1d2db86sca4384811e0b5e8707e68181f
   */
  nextToken?: string;
  /**
   * @remarks
   * The ID of the resource group.
   * 
   * @example
   * rg-aek****wia
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * Specifies whether hosting is enabled. Valid values:
   * - 1: Yes.
   * - 0: No.
   * 
   * @example
   * 1
   */
  trusteeFlag?: number;
  static names(): { [key: string]: string } {
    return {
      certificateStatus: 'CertificateStatus',
      keyword: 'Keyword',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      resourceGroupId: 'ResourceGroupId',
      trusteeFlag: 'TrusteeFlag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateStatus: 'string',
      keyword: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceGroupId: 'string',
      trusteeFlag: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

