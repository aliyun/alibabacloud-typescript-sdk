// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageBuildRiskByKeyResponseBodyDataList extends $dara.Model {
  /**
   * @remarks
   * The remediation suggestion.
   * 
   * @example
   * do not use root user
   */
  advice?: string;
  /**
   * @remarks
   * The description of the remediation suggestion for the build risk.
   * 
   * @example
   * the root user has excessive permissions
   */
  description?: string;
  /**
   * @remarks
   * The build command of the image layer.
   * 
   * @example
   * user root
   */
  layerCmd?: string;
  /**
   * @remarks
   * The digest of the image layer.
   * 
   * @example
   * 6ec898e6274f942e0e4a053eff1c3119026a6704e56cff206b2cec71f636****
   */
  layerDigest?: string;
  /**
   * @remarks
   * The risk prompt.
   * 
   * @example
   * the root user has excessive permissions
   */
  promt?: string;
  /**
   * @remarks
   * The key of the build risk rule category.
   * 
   * @example
   * other
   */
  riskClass?: string;
  /**
   * @remarks
   * The name of the build risk rule category.
   * 
   * @example
   * other
   */
  riskClassName?: string;
  /**
   * @remarks
   * The key of the build risk rule.
   * 
   * @example
   * no_user
   */
  riskKey?: string;
  /**
   * @remarks
   * The name of the build risk rule.
   * 
   * @example
   * no_user
   */
  riskKeyName?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **high**: High.
   * - **medium**: Medium.
   * - **low**: Low.
   * 
   * @example
   * medium
   */
  riskLevel?: string;
  static names(): { [key: string]: string } {
    return {
      advice: 'Advice',
      description: 'Description',
      layerCmd: 'LayerCmd',
      layerDigest: 'LayerDigest',
      promt: 'Promt',
      riskClass: 'RiskClass',
      riskClassName: 'RiskClassName',
      riskKey: 'RiskKey',
      riskKeyName: 'RiskKeyName',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advice: 'string',
      description: 'string',
      layerCmd: 'string',
      layerDigest: 'string',
      promt: 'string',
      riskClass: 'string',
      riskClassName: 'string',
      riskKey: 'string',
      riskKeyName: 'string',
      riskLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeImageBuildRiskByKeyResponseBodyDataPageInfo extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in a paging query. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query. Default value: 20. If you do not specify this parameter, 20 entries are returned by default.
   * > Specify a value for this parameter.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 109
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      pageSize: 'PageSize',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      pageSize: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeImageBuildRiskByKeyResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The list of build risks.
   */
  list?: DescribeImageBuildRiskByKeyResponseBodyDataList[];
  /**
   * @remarks
   * The parameters for the paging query.
   */
  pageInfo?: DescribeImageBuildRiskByKeyResponseBodyDataPageInfo;
  static names(): { [key: string]: string } {
    return {
      list: 'List',
      pageInfo: 'PageInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      list: { 'type': 'array', 'itemType': DescribeImageBuildRiskByKeyResponseBodyDataList },
      pageInfo: DescribeImageBuildRiskByKeyResponseBodyDataPageInfo,
    };
  }

  validate() {
    if(Array.isArray(this.list)) {
      $dara.Model.validateArray(this.list);
    }
    if(this.pageInfo && typeof (this.pageInfo as any).validate === 'function') {
      (this.pageInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeImageBuildRiskByKeyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The returned data.
   */
  data?: DescribeImageBuildRiskByKeyResponseBodyData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * successful
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 52870893-48A7-5A9E-9E05-6253E5B6****
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the API call is successful. Valid values:
   * - **true**: The API call is successful.
   * - **false**: The API call fails.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DescribeImageBuildRiskByKeyResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

