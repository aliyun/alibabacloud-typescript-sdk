// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFindingRecommendationResponseBodyError extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * InternalError
   */
  code?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * The request processing has failed due to some unknown error.
   */
  message?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingRecommendationResponseBodyRecommendedStepsOverPrivilegedRecommendedStep extends $dara.Model {
  /**
   * @remarks
   * The ARN of the currently attached policy.
   * 
   * @example
   * acs:ram::system:policy/AliyunOSSFullAccess
   */
  policyArn?: string;
  /**
   * @remarks
   * The list of authorization scopes for the current policy.
   */
  policyAttachedScopes?: string[];
  /**
   * @remarks
   * The time when the policy was last modified. The time is in ISO 8601 format and in UTC.
   * 
   * @example
   * 2022-01-01T00:00:00Z
   */
  policyUpdateTime?: string;
  /**
   * @remarks
   * The recommended action. Valid values: DETACH_POLICY, ATTACH_POLICY.
   * 
   * @example
   * DETACH_POLICY
   */
  recommendedAction?: string;
  /**
   * @remarks
   * The ARN of the recommended access policy to grant.
   * 
   * @example
   * acs:ram::1234567890:policy/RecommendedPolicy
   */
  recommendedPolicyArn?: string;
  /**
   * @remarks
   * The list of authorization scopes for the recommended new policy.
   */
  recommendedPolicyAttachedScopes?: string[];
  static names(): { [key: string]: string } {
    return {
      policyArn: 'PolicyArn',
      policyAttachedScopes: 'PolicyAttachedScopes',
      policyUpdateTime: 'PolicyUpdateTime',
      recommendedAction: 'RecommendedAction',
      recommendedPolicyArn: 'RecommendedPolicyArn',
      recommendedPolicyAttachedScopes: 'RecommendedPolicyAttachedScopes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      policyArn: 'string',
      policyAttachedScopes: { 'type': 'array', 'itemType': 'string' },
      policyUpdateTime: 'string',
      recommendedAction: 'string',
      recommendedPolicyArn: 'string',
      recommendedPolicyAttachedScopes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.policyAttachedScopes)) {
      $dara.Model.validateArray(this.policyAttachedScopes);
    }
    if(Array.isArray(this.recommendedPolicyAttachedScopes)) {
      $dara.Model.validateArray(this.recommendedPolicyAttachedScopes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingRecommendationResponseBodyRecommendedSteps extends $dara.Model {
  /**
   * @remarks
   * The details of the recommended step for over-privileged access.
   */
  overPrivilegedRecommendedStep?: GetFindingRecommendationResponseBodyRecommendedStepsOverPrivilegedRecommendedStep;
  static names(): { [key: string]: string } {
    return {
      overPrivilegedRecommendedStep: 'OverPrivilegedRecommendedStep',
    };
  }

  static types(): { [key: string]: any } {
    return {
      overPrivilegedRecommendedStep: GetFindingRecommendationResponseBodyRecommendedStepsOverPrivilegedRecommendedStep,
    };
  }

  validate() {
    if(this.overPrivilegedRecommendedStep && typeof (this.overPrivilegedRecommendedStep as any).validate === 'function') {
      (this.overPrivilegedRecommendedStep as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingRecommendationResponseBody extends $dara.Model {
  /**
   * @remarks
   * The time when the recommendation was completed.
   * 
   * @example
   * 2024-03-01T10:00:05Z16Z
   */
  completedTime?: string;
  /**
   * @remarks
   * The error message of the recommendation fault.
   */
  error?: GetFindingRecommendationResponseBodyError;
  /**
   * @remarks
   * The pagination token. This value is returned when more steps are available and can be used in the next request.
   * 
   * @example
   * eyJpbmRleCI6IjIifQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The type of the recommendation.
   * 
   * @example
   * OverPrivilegedRecommendation
   */
  recommendationType?: string;
  /**
   * @remarks
   * The list of recommended steps.
   */
  recommendedSteps?: GetFindingRecommendationResponseBodyRecommendedSteps[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * The ARN of the resource analyzed in the finding.
   * 
   * @example
   * acs:ram::1234567890:user/testuser
   */
  resourceArn?: string;
  /**
   * @remarks
   * The time when the recommendation was generated. The time is in ISO 8601 format and in UTC.
   * 
   * @example
   * 2024-03-01T10:00:00Z
   */
  startedTime?: string;
  /**
   * @remarks
   * The current status of the governance recommendation.
   * 
   * @example
   * SUCCEEDED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      completedTime: 'CompletedTime',
      error: 'Error',
      nextToken: 'NextToken',
      recommendationType: 'RecommendationType',
      recommendedSteps: 'RecommendedSteps',
      requestId: 'RequestId',
      resourceArn: 'ResourceArn',
      startedTime: 'StartedTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      completedTime: 'string',
      error: GetFindingRecommendationResponseBodyError,
      nextToken: 'string',
      recommendationType: 'string',
      recommendedSteps: { 'type': 'array', 'itemType': GetFindingRecommendationResponseBodyRecommendedSteps },
      requestId: 'string',
      resourceArn: 'string',
      startedTime: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.error && typeof (this.error as any).validate === 'function') {
      (this.error as any).validate();
    }
    if(Array.isArray(this.recommendedSteps)) {
      $dara.Model.validateArray(this.recommendedSteps);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

