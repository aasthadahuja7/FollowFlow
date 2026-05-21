import { useState } from "react";
import { useCreateLeadMutation } from "@/features/api/leads";
import {
  Button,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  FormLabel,
  FormControl,
  Input,
  VStack,
  Text,
  SimpleGrid,
  useToast,
  Select,
} from "@chakra-ui/react";

const CreateLeadForm = ({ isOpen, onClose }) => {
  const [createLead, { isLoading }] = useCreateLeadMutation();
  const [formLead, setFormLead] = useState({
    priority: "Medium",
    leadStatus: "Not Contacted",
  });
  const [errors, setErrors] = useState({});
  const toast = useToast();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormLead((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formLead.firstName) newErrors.firstName = "First name is required";
    if (!formLead.lastName) newErrors.lastName = "Last name is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await createLead(formLead).unwrap();
      toast({
        title: "Lead created.",
        description: "The Lead has been successfully created.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });
      setErrors({});
      setFormLead({
        priority: "Medium",
        leadStatus: "Not Contacted",
      });
      onClose();
    } catch (err) {
      toast({
        title: "An error occurred.",
        description: err.data?.message || "Failed to create lead",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      if (err.data && err.data.error?.details) {
        const validationError = err.data.error.details.reduce((acc, error) => {
          const fieldName = error.path.join(".");
          acc[fieldName] = error.message;
          return acc;
        }, {});
        setErrors(validationError);
      }
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Create New Lead</ModalHeader>
        <ModalCloseButton />
        <ModalBody>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4}>
              <SimpleGrid columns={2} spacing={4} w="full">
                <FormControl isInvalid={errors.firstName} isRequired>
                  <FormLabel>First Name</FormLabel>
                  <Input name="firstName" value={formLead.firstName || ""} onChange={handleChange} />
                  {errors.firstName && <Text color="red.500" fontSize="xs">{errors.firstName}</Text>}
                </FormControl>
                <FormControl isInvalid={errors.lastName} isRequired>
                  <FormLabel>Last Name</FormLabel>
                  <Input name="lastName" value={formLead.lastName || ""} onChange={handleChange} />
                  {errors.lastName && <Text color="red.500" fontSize="xs">{errors.lastName}</Text>}
                </FormControl>
                <FormControl>
                  <FormLabel>Email</FormLabel>
                  <Input name="email" value={formLead.email || ""} onChange={handleChange} />
                </FormControl>
                <FormControl>
                  <FormLabel>Phone</FormLabel>
                  <Input name="phone" value={formLead.phone || ""} onChange={handleChange} />
                </FormControl>
                <FormControl>
                  <FormLabel>Priority</FormLabel>
                  <Select name="priority" value={formLead.priority} onChange={handleChange}>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel>Follow-up Date</FormLabel>
                  <Input name="followUpDate" type="date" value={formLead.followUpDate || ""} onChange={handleChange} />
                </FormControl>
                <FormControl>
                  <FormLabel>Lead Status</FormLabel>
                  <Select name="leadStatus" value={formLead.leadStatus} onChange={handleChange}>
                    <option value="Not Contacted">Not Contacted</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Lost Lead">Lost Lead</option>
                  </Select>
                </FormControl>
                <FormControl>
                  <FormLabel>Industry</FormLabel>
                  <Input name="industry" value={formLead.industry || ""} onChange={handleChange} />
                </FormControl>
              </SimpleGrid>
              <FormControl>
                <FormLabel>Description</FormLabel>
                <Input name="description" value={formLead.description || ""} onChange={handleChange} />
              </FormControl>
            </VStack>
          </form>
        </ModalBody>
        <ModalFooter>
          <Button colorScheme="blue" mr={3} isLoading={isLoading} onClick={handleSubmit}>
            Save
          </Button>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateLeadForm;
