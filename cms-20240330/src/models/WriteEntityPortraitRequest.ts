// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class WriteEntityPortraitRequest extends $dara.Model {
  /**
   * @remarks
   * The inspection raw text or architecture description.
   * 
   * This parameter is required.
   * 
   * @example
   * The node pool uses pay-as-you-go elastic nodes
   */
  content?: string;
  /**
   * @remarks
   * The cognitive dimension identifier. Valid values: user_input, infrastructure, compute, workload, delivery, dependency, security, resilience, and observability.
   * 
   * This parameter is required.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * The stable name of the architecture document within the dimension. This parameter is required for arch and a 422 error is returned if it is missing. This parameter is ignored when inspection is passed.
   * 
   * @example
   * vpc-plan
   */
  docSlug?: string;
  /**
   * @remarks
   * The material type. inspection indicates inspection raw text, and arch indicates architecture documents.
   * 
   * This parameter is required.
   * 
   * @example
   * inspection
   */
  kind?: string;
  /**
   * @remarks
   * The time when the inspection occurred, in UTC. This parameter is used only for inspection. If you do not specify this parameter, the current server time is used. This parameter is ignored when arch is passed.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   */
  occurredAt?: string;
  /**
   * @remarks
   * The source of the architecture document, such as gitops, wiki, or manual. This parameter is used only for arch. Default value: manual. This parameter is ignored when inspection is passed.
   * 
   * @example
   * manual
   */
  source?: string;
  /**
   * @remarks
   * Reserved for compatibility. Architecture fact extraction is always completed before this call returns, and summary refresh starts immediately. This field no longer delays these two steps. Default value: false. When a 200 status code is returned, the summary is usually not yet complete.
   * 
   * @example
   * false
   */
  syncIngest?: boolean;
  /**
   * @remarks
   * The title of the architecture document. This parameter is used only for arch and is ignored when inspection is passed.
   * 
   * @example
   * Production cluster VPC planning
   */
  title?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'content',
      dimension: 'dimension',
      docSlug: 'docSlug',
      kind: 'kind',
      occurredAt: 'occurredAt',
      source: 'source',
      syncIngest: 'syncIngest',
      title: 'title',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      dimension: 'string',
      docSlug: 'string',
      kind: 'string',
      occurredAt: 'string',
      source: 'string',
      syncIngest: 'boolean',
      title: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

