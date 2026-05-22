<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, PUT");

require_once '../../config/database.php';

$database = new Database();
$db = $database->getConnection();

$method = $_SERVER['REQUEST_METHOD'];
$data = json_decode(file_get_contents("php://input"));

// ==========================================
// ROTA 1: POST - Solicitar recuperação
// ==========================================
if($method == 'POST' && !empty($data->email) && empty($data->token)) {
    $query = "SELECT id, username, email FROM users WHERE email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $data->email);
    $stmt->execute();
    
    if($stmt->rowCount() > 0) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Gerar código de 6 dígitos
        $codigo = rand(100000, 999999);
        $expiry = date('Y-m-d H:i:s', strtotime('+15 minutes'));
        
        // Salvar código no banco
        $query = "UPDATE users SET reset_token = :token, reset_token_expiry = :expiry WHERE id = :id";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':token', $codigo);
        $stmt->bindParam(':expiry', $expiry);
        $stmt->bindParam(':id', $row['id']);
        
        if($stmt->execute()) {
            http_response_code(200);
            echo json_encode([
                "success" => true,
                "message" => "Código de recuperação enviado!",
                "codigo" => $codigo,
                "email" => $row['email']
            ]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Erro ao gerar código!"]);
        }
    } else {
        http_response_code(404);
        echo json_encode(["success" => false, "message" => "Email não encontrado!"]);
    }
}
// ==========================================
// ROTA 2: PUT - Verificar código e alterar senha
// ==========================================
elseif($method == 'PUT' && !empty($data->email) && !empty($data->codigo) && !empty($data->nova_senha)) {
    // Verificar código
    $query = "SELECT id, reset_token, reset_token_expiry FROM users WHERE email = :email AND reset_token = :codigo";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $data->email);
    $stmt->bindParam(':codigo', $data->codigo);
    $stmt->execute();
    
    if($stmt->rowCount() > 0) {
        $row = $stmt->fetch(PDO::FETCH_ASSOC);
        
        // Verificar expiração
        if(strtotime($row['reset_token_expiry']) > time()) {
            // Atualizar senha
            $nova_senha_hash = password_hash($data->nova_senha, PASSWORD_BCRYPT);
            
            $query = "UPDATE users SET password = :password, reset_token = NULL, reset_token_expiry = NULL WHERE id = :id";
            $stmt = $db->prepare($query);
            $stmt->bindParam(':password', $nova_senha_hash);
            $stmt->bindParam(':id', $row['id']);
            
            if($stmt->execute()) {
                http_response_code(200);
                echo json_encode([
                    "success" => true,
                    "message" => "Senha alterada com sucesso! Faça login com a nova senha."
                ]);
            } else {
                http_response_code(500);
                echo json_encode(["success" => false, "message" => "Erro ao atualizar senha!"]);
            }
        } else {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "Código expirado! Solicite um novo."]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Código inválido!"]);
    }
}
else {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Dados incompletos!"]);
}
?>