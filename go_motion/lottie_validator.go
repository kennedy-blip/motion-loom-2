package motionloom
import("encoding/json";"errors")
type Lottie struct{Version string `json:"v"`;FrameRate float64 `json:"fr"`;Width int `json:"w"`;Height int `json:"h"`;Layers []json.RawMessage `json:"layers"`}
func ValidateLottie(data []byte)(Lottie,error){var doc Lottie;if err:=json.Unmarshal(data,&doc);err!=nil{return doc,err};if doc.Version==""||doc.FrameRate<=0||doc.Width<=0||doc.Height<=0{return doc,errors.New("invalid Lottie header")};if doc.Layers==nil{return doc,errors.New("layers must be an array")};return doc,nil}