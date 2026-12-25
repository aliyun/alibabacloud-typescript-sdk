// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LoadAgentSessionRequestParamsMeta extends $dara.Model {
  /**
   * @remarks
   * In a resumable transfer scenario, pulls subsequent SSE output from the specified position.
   * 
   * @example
   * 10000
   */
  beginLogOffset?: number;
  /**
   * @remarks
   * Specifies whether to query the pending interaction status. If you set this parameter to true, the system attempts to return hasActivePrompt and pendingInteractions in the Result._meta of the final history frame to verify unanswered questions or pending approval requests when resuming a session. If this parameter is omitted or set to false, the original loading behavior applies. The history can still be returned when the status query is unavailable. The absence of status fields indicates that the status is unknown. An empty list in an archived snapshot does not indicate that there are no pending interaction requests.
   * 
   * @example
   * true
   */
  includePendingInteractions?: boolean;
  /**
   * @remarks
   * Specifies whether the scenario is a resumable transfer. In scenarios where the SSE stream is unstable, such as network instability causing the SSE stream to be interrupted, you can use this flag to indicate that SSE return data should be repulled from the breakpoint position.
   * 
   * @example
   * true
   */
  isReload?: boolean;
  static names(): { [key: string]: string } {
    return {
      beginLogOffset: 'BeginLogOffset',
      includePendingInteractions: 'IncludePendingInteractions',
      isReload: 'IsReload',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginLogOffset: 'number',
      includePendingInteractions: 'boolean',
      isReload: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LoadAgentSessionRequestParams extends $dara.Model {
  /**
   * @remarks
   * The ACP extension parameters for DataWorks.
   */
  meta?: LoadAgentSessionRequestParamsMeta;
  /**
   * @remarks
   * The ID of the target session. If the session does not exist, an SSE error frame is returned.
   * 
   * @example
   * sess_0f12abc34
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      meta: 'Meta',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      meta: LoadAgentSessionRequestParamsMeta,
      sessionId: 'string',
    };
  }

  validate() {
    if(this.meta && typeof (this.meta as any).validate === 'function') {
      (this.meta as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class LoadAgentSessionRequest extends $dara.Model {
  /**
   * @remarks
   * The ID provided by the requester, which is echoed back as is.
   * 
   * @example
   * 4as3dasf654a
   */
  id?: string;
  /**
   * @remarks
   * The JSON-RPC version. Set the value to 2.0.
   * 
   * @example
   * 2.0
   */
  jsonrpc?: string;
  /**
   * @remarks
   * The business parameters.
   */
  params?: LoadAgentSessionRequestParams;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      jsonrpc: 'Jsonrpc',
      params: 'Params',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      jsonrpc: 'string',
      params: LoadAgentSessionRequestParams,
    };
  }

  validate() {
    if(this.params && typeof (this.params as any).validate === 'function') {
      (this.params as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

