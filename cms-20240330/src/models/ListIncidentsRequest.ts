// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListIncidentsRequest extends $dara.Model {
  /**
   * @remarks
   * The array node index.
   * 
   * @example
   * 0
   */
  arrayIndex?: string;
  /**
   * @remarks
   * The effective end time.
   * 
   * @example
   * 1762949372000
   */
  endTime?: number;
  /**
   * @remarks
   * The maximum number of results to return for the current request.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * aW5jaWRlbnQtbmV4dC1wYWdlLTI=
   */
  nextToken?: string;
  /**
   * @remarks
   * The comparison operator that determines how to match tag values.
   * 
   * @example
   * lessThan
   */
  operator?: string;
  /**
   * @remarks
   * The memory owner.
   * 
   * @example
   * test
   */
  owner?: string;
  /**
   * @remarks
   * The account ID of the participant.
   * 
   * @example
   * user-contact-001
   */
  participant?: string;
  /**
   * @remarks
   * The backup plan ID.
   * 
   * @example
   * 1300000107
   */
  planId?: string;
  /**
   * @remarks
   * The UUID of the associated incident.
   * 
   * @example
   * The UUID of the target incident to disassociate.
   */
  relatedIncidentUuid?: string;
  /**
   * @remarks
   * The resource product, such as ECS.
   * 
   * @example
   * ECS
   */
  resourceDomain?: string;
  /**
   * @remarks
   * The resource entity ID.
   * 
   * @example
   * i-bp1234567890abcdef
   */
  resourceEntityId?: string;
  /**
   * @remarks
   * The resource entity type.
   * 
   * @example
   * ACS::ECS::Instance
   */
  resourceEntityType?: string;
  /**
   * @remarks
   * The list of resource properties.
   * 
   * @example
   * [{"resourceDomain":"ECS"}]
   */
  resourceProps?: string;
  /**
   * @remarks
   * The resource tags.
   * 
   * @example
   * [{"key":"env","value":"prod"}]
   */
  resourceTags?: string;
  /**
   * @remarks
   * The root cause category.
   * 
   * @example
   * CONFIGURATION_ERROR
   */
  rootCauseCategory?: string;
  /**
   * @remarks
   * The severity level.
   * 
   * @example
   * P1
   */
  severity?: string;
  /**
   * @remarks
   * The solution description.
   * 
   * @example
   * Normal operation is restored after restarting the service
   */
  solution?: string;
  /**
   * @remarks
   * The effective start time.
   * 
   * @example
   * 1764296003000
   */
  startTime?: number;
  /**
   * @remarks
   * The collector state.
   * 
   * @example
   * triggered
   */
  state?: string;
  /**
   * @remarks
   * The tag array.
   * 
   * @example
   * [{"key":"biz_line","value":"02 Cloud Payment Gateway"}]
   */
  tags?: string;
  /**
   * @remarks
   * The text node index.
   * 
   * @example
   * 0
   */
  textIndex?: string;
  /**
   * @remarks
   * The session title.
   * 
   * @example
   * testLive
   */
  title?: string;
  /**
   * @remarks
   * The workspace name.
   * 
   * This parameter is required.
   * 
   * @example
   * workspace-test
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      arrayIndex: 'arrayIndex',
      endTime: 'endTime',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      operator: 'operator',
      owner: 'owner',
      participant: 'participant',
      planId: 'planId',
      relatedIncidentUuid: 'relatedIncidentUuid',
      resourceDomain: 'resourceDomain',
      resourceEntityId: 'resourceEntityId',
      resourceEntityType: 'resourceEntityType',
      resourceProps: 'resourceProps',
      resourceTags: 'resourceTags',
      rootCauseCategory: 'rootCauseCategory',
      severity: 'severity',
      solution: 'solution',
      startTime: 'startTime',
      state: 'state',
      tags: 'tags',
      textIndex: 'textIndex',
      title: 'title',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      arrayIndex: 'string',
      endTime: 'number',
      maxResults: 'number',
      nextToken: 'string',
      operator: 'string',
      owner: 'string',
      participant: 'string',
      planId: 'string',
      relatedIncidentUuid: 'string',
      resourceDomain: 'string',
      resourceEntityId: 'string',
      resourceEntityType: 'string',
      resourceProps: 'string',
      resourceTags: 'string',
      rootCauseCategory: 'string',
      severity: 'string',
      solution: 'string',
      startTime: 'number',
      state: 'string',
      tags: 'string',
      textIndex: 'string',
      title: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

