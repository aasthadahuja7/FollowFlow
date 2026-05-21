import { useState, useMemo } from "react";
import { Link as RouterLink } from "react-router-dom";
import {
  Card,
  CardBody,
  CardFooter,
  Text,
  Heading,
  Button,
  SimpleGrid,
  Center,
  Box,
  HStack,
  Tooltip,
  Spinner,
  Input,
  VStack,
  Badge,
  useDisclosure,
} from "@chakra-ui/react";
import { useGetLeadsListQuery, useDeleteLeadMutation } from "@/features/api/leads";
import { AddIcon, DeleteIcon, EditIcon, EmailIcon, PhoneIcon } from "@chakra-ui/icons";
import CreateLeadForm from "./CreateLeadForm";

const LeadsList = () => {
  const { data: leads, error, isLoading } = useGetLeadsListQuery();
  const [deleteLead] = useDeleteLeadMutation();
  const [searchTerm, setSearchTerm] = useState("");
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleDeleteClick = async (id) => {
    if (window.confirm("Are you sure you want to delete this lead?")) {
      await deleteLead(id);
    }
  };

  const filteredLeads = useMemo(() => {
    return leads?.filter(
      (lead) =>
        lead.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.lastName.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [leads, searchTerm]);

  const getStatusColor = (status) => {
    switch (status) {
      case "At Risk":
        return "red";
      case "Pending":
        return "yellow";
      case "Active":
        return "green";
      default:
        return "gray";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "red";
      case "Medium":
        return "orange";
      case "Low":
        return "blue";
      default:
        return "gray";
    }
  };

  if (isLoading) {
    return (
      <Center height="100vh">
        <Spinner size="xl" />
      </Center>
    );
  }

  if (error) {
    return (
      <Center height="100vh" className="px-4">
        <Text color="red.500">{error.message}</Text>
      </Center>
    );
  }

  return (
    <Box className="px-4">
      <Heading as="h1" size="xl" mb={6}>
        <HStack justify="space-between">
          <Text>Leads</Text>
          <Button leftIcon={<AddIcon />} colorScheme="blue" onClick={onOpen}>
            Add lead
          </Button>
        </HStack>
      </Heading>
      <CreateLeadForm isOpen={isOpen} onClose={onClose} />
      <Input
        placeholder="Search by name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        mb={4}
      />
      <SimpleGrid spacing={6} templateColumns="repeat(auto-fill, minmax(280px, 1fr))">
        {filteredLeads?.map((lead) => (
          <Card
            key={lead._id}
            boxShadow="md"
            rounded="md"
            border={lead.followUpMissed ? "2px solid" : "none"}
            borderColor={lead.followUpMissed ? "red.500" : "transparent"}
            _hover={{ boxShadow: "xl" }}
            p={2}>
            <CardBody p={4}>
              <VStack align="start" spacing={2}>
                <HStack justify="space-between" w="100%">
                  <Text fontSize="lg" fontWeight="bold">
                    {lead.firstName} {lead.lastName}
                  </Text>
                  <Badge colorScheme={getStatusColor(lead.dynamicStatus)}>
                    {lead.dynamicStatus}
                  </Badge>
                </HStack>
                {lead.followUpMissed && (
                   <Badge colorScheme="red" variant="solid">
                    Follow-up missed
                  </Badge>
                )}
                <Text fontSize="sm" color="gray.600">{lead.company?.name || "No Company"}</Text>
                <HStack>
                   <Badge variant="outline" colorScheme={getPriorityColor(lead.smartPriority)}>
                    Priority: {lead.smartPriority}
                  </Badge>
                </HStack>
                {lead.followUpDate && (
                   <Text fontSize="xs" color="blue.500">
                    Follow-up: {new Date(lead.followUpDate).toLocaleDateString()}
                  </Text>
                )}
              </VStack>
            </CardBody>
            <CardFooter borderTop="1px" borderColor="gray.100" justifyContent="flex-end">
              <HStack spacing={1}>
                <Tooltip label={lead.email} aria-label="Email">
                  <Button variant="ghost" colorScheme="blue" size="sm">
                    <EmailIcon />
                  </Button>
                </Tooltip>
                {lead.phone && (
                  <Tooltip label={lead.phone} aria-label="Phone">
                    <Button variant="ghost" colorScheme="blue" size="sm">
                      <PhoneIcon />
                    </Button>
                  </Tooltip>
                )}
                <Button
                  variant="ghost"
                  as={RouterLink}
                  to={`/leads/${lead._id}`}
                  size="sm">
                  <EditIcon color="green.500" />
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => handleDeleteClick(lead._id)}
                  size="sm">
                  <DeleteIcon color="red.500" />
                </Button>
              </HStack>
            </CardFooter>
          </Card>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default LeadsList;
