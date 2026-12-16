// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageListRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The name of the image repository. This parameter supports exact match filtering. If you do not specify this parameter, no filter is applied.
   * 
   * @example
   * opa-test
   */
  repoName?: string;
  /**
   * @remarks
   * The risk status of the image for exact match filtering. Valid values:
   * - **YES**: Risks exist.
   * - **NO**: No risks exist.
   * 
   * @example
   * YES
   */
  riskStatus?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      repoName: 'RepoName',
      riskStatus: 'RiskStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
      repoName: 'string',
      riskStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

