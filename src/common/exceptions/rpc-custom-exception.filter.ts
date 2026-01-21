
import { Catch, ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { RpcException } from '@nestjs/microservices';

@Catch(RpcException)
export class RpcCustomExceptionFilter implements ExceptionFilter {

    catch(exception: RpcException, host: ArgumentsHost) {
        const ctx = host.switchToHttp(); //ctx significa contexto
        const response = ctx.getResponse();

        const rpcError = exception.getError();

        if (typeof rpcError === 'object' && rpcError !== null && 'status' in rpcError && 'message' in rpcError) {
            const payload = rpcError as { status?: number | string; message?: any };
            const status = isNaN(Number(payload.status)) ? 400 : Number(payload.status); //Si status no se puede convertir a un numero siempre devuelve 400, si si se puede convertir a numero se devuelve a si mismo
            return response.status(status).json(payload);
        }

        //por default si rpcError es string
        response.status(400).json({
            status: 400,
            message: typeof rpcError === 'string' ? rpcError : JSON.stringify(rpcError)
        });
    }

}
