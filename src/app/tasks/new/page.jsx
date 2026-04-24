import { newTaskAction } from "@/lib/actions";
import {
  Button,
  Description,
  Input,
  Label,
  ListBox,
  TextField,
  Select,
  Modal,
  Form,
  FieldError,
} from "@heroui/react";

const NewTask = () => {
  return (
    <div className="w-1/2 mx-auto">
      <h2 className="text-5xl">Add a New Task</h2>
      <div>
        <Form action={newTaskAction} className="flex flex-col gap-4">
          <TextField
            isRequired
            miniLength={5}
            validate={(value) => {
              if (value.length < 8) {
                return "Password must be at least 8 characters";
              }
            }}
            className="w-full"
            name="title"
            type="text"
          >
            <Label>Title</Label>
            <Input placeholder="Enter your task title" />
            <FieldError/>
          </TextField>
          <TextField className="w-full" name="description" type="text">
            <Label>Task Description</Label>
            <Input placeholder="Enter your description" />
          </TextField>

          <Select
            name="priority"
            className="w-[256px]"
            placeholder="Select one"
          >
            <Label>Priority</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="low" textValue="low">
                  Low
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="medium" textValue="medium">
                  Medium
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="high" textValue="high">
                  High
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
            <Description>Select your state of residence</Description>
          </Select>

          <Select name="status" className="w-[256px]" placeholder="Select one">
            <Label>Status</Label>
            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                <ListBox.Item id="pending" textValue="pending">
                  Pending
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="progress" textValue="Progress">
                  Progress
                  <ListBox.ItemIndicator />
                </ListBox.Item>
                <ListBox.Item id="completed" textValue="completed">
                  Completed
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              </ListBox>
            </Select.Popover>
            <Description>Select your state of residence</Description>
          </Select>

          <TextField className="w-full" name="assignedTo">
            <Label>Assigned To</Label>
            <Input placeholder="Enter your task" />
          </TextField>
          <Modal.Footer>
            <Button slot="close" variant="secondary">
              Cancel
            </Button>
            <Button slot="close" type="submit">
              Submit Task
            </Button>
          </Modal.Footer>
        </Form>
      </div>
    </div>
  );
};

export default NewTask;
