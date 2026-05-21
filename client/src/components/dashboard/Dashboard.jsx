import { Grid, GridItem, HStack, Box, Alert, AlertIcon, AlertTitle, AlertDescription, VStack, Text, Stat, StatLabel, StatNumber, StatHelpText, SimpleGrid, Spinner, Center } from "@chakra-ui/react";
import BarChart from "../charts/BarChart";
import LineChart from "../charts/LineChart";
import PolarChart from "../charts/PolarChart";
import { useGetLeadsListQuery } from "@/features/api/leads";

export default function Dashboard() {
  const { data: leads, isLoading } = useGetLeadsListQuery();

  if (isLoading) {
    return (
      <Center height="50vh">
        <Spinner size="xl" color="blue.500" />
      </Center>
    );
  }

  const missedLeads = leads?.filter(lead => lead.followUpMissed);
  
  const totalLeads = leads?.length || 0;
  const activeLeads = leads?.filter(l => l.dynamicStatus === "Active").length || 0;
  const atRiskLeads = leads?.filter(l => l.dynamicStatus === "At Risk").length || 0;
  const pendingFollowups = leads?.filter(l => l.followUpDate && !l.followUpMissed).length || 0;

  return (
    <div className="px-4">
      <h1 className="text-2xl font-bold py-4">Dashboard Overview</h1>
      
      <SimpleGrid columns={{ base: 1, md: 4 }} spacing={4} mb={8}>
        <Stat p={4} shadow="md" border="1px solid" borderColor="gray.100" borderRadius="md">
          <StatLabel>Total Leads</StatLabel>
          <StatNumber>{totalLeads}</StatNumber>
        </Stat>
        <Stat p={4} shadow="md" border="1px solid" borderColor="gray.100" borderRadius="md" color="green.600">
          <StatLabel>Active Leads</StatLabel>
          <StatNumber>{activeLeads}</StatNumber>
        </Stat>
        <Stat p={4} shadow="md" border="1px solid" borderColor="gray.100" borderRadius="md" color="red.600">
          <StatLabel>At Risk Leads</StatLabel>
          <StatNumber>{atRiskLeads}</StatNumber>
        </Stat>
        <Stat p={4} shadow="md" border="1px solid" borderColor="gray.100" borderRadius="md" color="blue.600">
          <StatLabel>Pending Follow-ups</StatLabel>
          <StatNumber>{pendingFollowups}</StatNumber>
        </Stat>
      </SimpleGrid>

      {missedLeads?.length > 0 && (
        <VStack align="stretch" mb={6}>
          {missedLeads.map(lead => (
            <Alert status="error" key={lead._id} borderRadius="md">
              <AlertIcon />
              <AlertTitle mr={2}>Follow-up missed!</AlertTitle>
              <AlertDescription>
                You missed a follow-up with <strong>{lead.firstName} {lead.lastName}</strong>.
              </AlertDescription>
            </Alert>
          ))}
        </VStack>
      )}

      <Grid templateRows="repeat(1, 1fr)" templateColumns="repeat(1, 1fr)" gap={4}>
        <GridItem colSpan={1} bg="">
          <h2 className="text-xl font-semibold mb-4">Performance Charts</h2>
          <HStack spacing={8}>
            <BarChart />
            <LineChart />
          </HStack>
          <Box mt={8}>
            <PolarChart />
          </Box>
        </GridItem>
      </Grid>
    </div>
  );
}
