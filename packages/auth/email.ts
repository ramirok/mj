import { SESv2Client, SendEmailCommand } from "@aws-sdk/client-sesv2"
import { Resource } from "sst"

const client = new SESv2Client()
export async function sendEmail(destination: string, code: string) {
	await client.send(new SendEmailCommand({
		FromEmailAddress: Resource.MyEmail.sender,
		Content: {
			Simple: {
				Subject: {
					Data: "Sign-in to MJ!",
				},
				Body: {
					Text: {
						Data: `Hello from MJ. the code is ${code}`,
					},
				},
			},
		},
		Destination: {
			ToAddresses: [destination]
		}
	}))
}
