// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidatePolicyResponseBodyFindings extends $dara.Model {
  /**
   * @remarks
   * The type of the analysis result.
   * 
   * @example
   * Error
   */
  findingType?: string;
  /**
   * @remarks
   * The unique code of the issue that identifies the specific validation rule.
   * 
   * @example
   * INVALID_EFFECT
   */
  issueCode?: string;
  /**
   * @remarks
   * The list of path locations of the issue in the policy document.
   */
  paths?: string[];
  static names(): { [key: string]: string } {
    return {
      findingType: 'FindingType',
      issueCode: 'IssueCode',
      paths: 'Paths',
    };
  }

  static types(): { [key: string]: any } {
    return {
      findingType: 'string',
      issueCode: 'string',
      paths: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.paths)) {
      $dara.Model.validateArray(this.paths);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ValidatePolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of issues found during policy validation.
   */
  findings?: ValidatePolicyResponseBodyFindings[];
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      findings: 'Findings',
      nextToken: 'NextToken',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      findings: { 'type': 'array', 'itemType': ValidatePolicyResponseBodyFindings },
      nextToken: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.findings)) {
      $dara.Model.validateArray(this.findings);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

